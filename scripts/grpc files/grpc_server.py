import grpc
from concurrent import futures
import os
import uuid
import time
from pathlib import Path

# Import generated protobuf code (will be generated later)
import chat_pb2
import chat_pb2_grpc

class ChatServicer(chat_pb2_grpc.ChatServiceServicer):
    def __init__(self):
        self.upload_path = Path("../data/uploads")
        self.sessions = {}
        self.ensure_upload_directory()
        print("ChatServicer initialized")

    def ensure_upload_directory(self):
        """Ensure the upload directory exists"""
        self.upload_path.mkdir(parents=True, exist_ok=True)

    def StartSession(self, request, context):
        """Start a new chat session"""
        try:
            print(f"StartSession called with client_id: {request.client_id}")
            
            session_id = str(uuid.uuid4())
            print(f"Generated session ID: {session_id}")
            
            self.sessions[session_id] = {
                'client_id': request.client_id,
                'created_at': time.time(),
                'files': []
            }

            response = chat_pb2.SessionResponse(
                session_id=session_id,
                success=True,
                message="Session started successfully"
            )
            print(f"Sending response: {response}")
            return response

        except Exception as e:
            error_msg = f"Failed to start session: {str(e)}"
            print(f"Error: {error_msg}")
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(error_msg)
            raise


    def SendMessage(self, request, context):
        """Handle incoming chat messages"""
        try:
            if request.session_id not in self.sessions:
                return chat_pb2.ChatResponse(
                    success=False,
                    error_message="Invalid session ID"
                )

            # Here you can integrate with your existing chat logic
            # For now, we'll just echo the message back
            response_text = f"Server received: {request.text}"
            
            return chat_pb2.ChatResponse(
                text=response_text,
                success=True
            )
        except Exception as e:
            return chat_pb2.ChatResponse(
                success=False,
                error_message=str(e)
            )

    def UploadFile(self, request_iterator, context):
        """Handle file uploads"""
        file_info = None
        file_path = None
        file_id = str(uuid.uuid4())

        try:
            for request in request_iterator:
                if request.HasField('info'):
                    # First message contains file info
                    file_info = request.info
                    safe_filename = f"{file_id}_{file_info.filename}"
                    file_path = self.upload_path / safe_filename
                    
                    # Add file to session
                    if request.session_id in self.sessions:
                        self.sessions[request.session_id]['files'].append({
                            'file_id': file_id,
                            'filename': file_info.filename,
                            'path': str(file_path),
                            'uploaded_at': time.time()
                        })
                    
                elif request.HasField('chunk'):
                    # Subsequent messages contain file chunks
                    if file_path is None:
                        raise Exception("File info not received")
                    
                    # Write chunk to file
                    with open(file_path, 'ab') as f:
                        f.write(request.chunk)

            return chat_pb2.FileResponse(
                success=True,
                message=f"File uploaded successfully",
                file_id=file_id
            )

        except Exception as e:
            # Clean up partially uploaded file
            if file_path and file_path.exists():
                file_path.unlink()
            
            return chat_pb2.FileResponse(
                success=False,
                message=f"Error uploading file: {str(e)}"
            )

class ServerInterceptor(grpc.ServerInterceptor):
    def intercept_service(self, continuation, handler_call_details):
        print(f"Received request: {handler_call_details.method}")
        return continuation(handler_call_details)

def serve():
    interceptors = [ServerInterceptor()]
    server = grpc.server(
        futures.ThreadPoolExecutor(max_workers=10),
        interceptors=interceptors,
        options=[
            ('grpc.max_send_message_length', 100 * 1024 * 1024),
            ('grpc.max_receive_message_length', 100 * 1024 * 1024),
            ('grpc.enable_http_proxy', 0)
        ]
    )
    
    chat_pb2_grpc.add_ChatServiceServicer_to_server(ChatServicer(), server)
    server.add_insecure_port('0.0.0.0:50051')
    print("Starting server on port 50051...")
    server.start()
    print("✅ gRPC server is now listening — waiting for connections...")
    
    try:
        while True:
            time.sleep(10)
    except KeyboardInterrupt:
        print("\nShutting down server...")
        server.stop(0)

if __name__ == '__main__':
    serve()