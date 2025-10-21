import { grpc } from '@improbable-eng/grpc-web';
import { chat } from '../proto/chat.js';

// Monkey-patch all protobuf message classes to add serializeBinary method
const messageClasses = [
  chat.ChatMessage,
  chat.ChatResponse, 
  chat.FileUpload,
  chat.FileInfo,
  chat.FileResponse,
  chat.SessionRequest,
  chat.SessionResponse
];

messageClasses.forEach(MessageClass => {
  if (MessageClass && MessageClass.prototype) {
    MessageClass.prototype.serializeBinary = function() {
      return MessageClass.encode(this).finish();
    };
  }
});


const GRPC_HOST = 'http://localhost:8081';

class ChatClient {
    constructor() {
        this.sessionId = null;
        this.lastMessage = null;
    }

    async startSession() {
        return new Promise((resolve, reject) => {
            try {
                const request = new chat.SessionRequest({
                    client_id: 'web-client-' + Date.now()
                });

                console.log('Request object:', request);
                console.log('Has serializeBinary?', typeof request.serializeBinary);
                
                const methodDescriptor = {
                    methodName: "StartSession",
                    service: {
                        serviceName: "chat.ChatService"
                    },
                    requestStream: false,
                    responseStream: false,
                    requestType: chat.SessionRequest,
                    responseType: chat.SessionResponse
                };

                const transport = grpc.CrossBrowserHttpTransport({
                    withCredentials: false,
                    baseUrl: GRPC_HOST
                });

            grpc.unary(methodDescriptor, {
                request: request,
                host: GRPC_HOST,
                transport: transport,
                debug: true, // Enable debug logging
                onHeaders: (headers) => {
                    console.log('Received headers:', headers);
                    // Check if we have proper gRPC headers
                    if (!headers.has('grpc-status')) {
                        console.warn('Missing grpc-status header');
                    }
                },
                onMessage: (message) => {
                    console.log('Received message:', message);
                    if (message) {
                        this.lastMessage = message; // Store the raw message
                        const response = message.toObject();
                        console.log('Parsed response:', response);
                        // Use session_id instead of sessionId
                        this.sessionId = response.session_id;
                        console.log('Set sessionId to:', this.sessionId);
                    }
                },
                onEnd: ({ status, statusMessage, headers, message, trailers }) => {
                    console.log('Call ended status:', status);
                    console.log('Status message:', statusMessage);
                    console.log('Headers:', headers);
                    console.log('Message:', message);
                    console.log('Trailers:', trailers);
                    
                    if (status === 0 || status === grpc.Code.OK) {
                        console.log('Status code indicates success');
                        try {
                            if (message) {
                                const response = message.toObject();
                                console.log('Response object:', response);
                                this.sessionId = response.session_id;
                            }
                            
                            if (this.sessionId) {
                                resolve({
                                    session_id: this.sessionId,
                                    success: true,
                                    message: statusMessage || 'Session started successfully'
                                });
                            } else {
                                console.error('No session ID in response');
                                reject(new Error('Session ID not received'));
                            }
                        } catch (error) {
                            console.error('Error processing response:', error);
                            reject(new Error('Error processing response'));
                        }
                    } else {
                        console.error('Failed with status:', status);
                        reject(new Error(`Failed to start session: ${statusMessage || 'Unknown error'}`));
                    }
                }
            });
            } catch (error) {
                console.error('gRPC call error:', error);
                reject(error);
            }
        });
    }

    async sendMessage(text) {
        return new Promise((resolve, reject) => {
            console.log('sendMessage called with text:', text);
            
            if (!this.sessionId) {
                console.error('No active session');
                reject(new Error('No active session'));
                return;
            }

            try {
                const request = new chat.ChatMessage({
                    text: text,
                    session_id: this.sessionId
                });

                console.log('ChatMessage request:', request);
                console.log('Has serializeBinary?', 'serializeBinary' in request);

                const methodDescriptor = {
                    methodName: "SendMessage",
                    service: {
                        serviceName: "chat.ChatService"
                    },
                    requestStream: false,
                    responseStream: false,
                    requestType: chat.ChatMessage,
                    responseType: chat.ChatResponse
                };

                grpc.unary(methodDescriptor, {
                    request: request,
                    host: GRPC_HOST,
                    onEnd: ({ status, statusMessage, message }) => {
                        if (status === grpc.Code.OK && message) {
                            resolve(message.toObject());
                        } else {
                            reject(new Error(statusMessage));
                        }
                    }
                });
            } catch (error) {
                console.error('Exception in sendMessage:', error);
                reject(error);
            }
        });
    }

    async uploadFile(file) {
        return new Promise((resolve, reject) => {
            console.log('uploadFile called with file:', file.name);
            
            if (!this.sessionId) {
                reject(new Error('No active session'));
                return;
            }

            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const fileContent = new Uint8Array(reader.result);
                    const CHUNK_SIZE = 1024 * 64;
                    let offset = 0;

                    const methodDescriptor = {
                        methodName: "UploadFile",
                        service: {
                            serviceName: "chat.ChatService"
                        },
                        requestStream: true,
                        responseStream: false,
                        requestType: chat.FileUpload,
                        responseType: chat.FileResponse
                    };

                    const client = grpc.client(methodDescriptor, {
                        host: GRPC_HOST,
                    });

                    client.onMessage((message) => {
                        const response = message.toObject();
                        if (response.success) {
                            resolve(response);
                        } else {
                            reject(new Error(response.message));
                        }
                    });

                    client.onEnd((code, msg) => {
                        if (code !== grpc.Code.OK) {
                            reject(new Error(msg));
                        }
                    });

                    client.start();

                    // Test creating FileUpload message
                    const fileInfo = new chat.FileInfo({
                        filename: file.name,
                        content_type: file.type
                    });
                    console.log('FileInfo created:', fileInfo);
                    console.log('FileInfo has serializeBinary?', 'serializeBinary' in fileInfo);

                    const infoRequest = new chat.FileUpload({
                        info: fileInfo,
                        session_id: this.sessionId
                    });
                    console.log('FileUpload (info) created:', infoRequest);
                    console.log('FileUpload has serializeBinary?', 'serializeBinary' in infoRequest);

                    client.send(infoRequest);

                    while (offset < fileContent.length) {
                        const chunk = fileContent.slice(offset, offset + CHUNK_SIZE);
                        const chunkRequest = new chat.FileUpload({
                            chunk: chunk,
                            session_id: this.sessionId
                        });
                        client.send(chunkRequest);
                        offset += CHUNK_SIZE;
                    }

                    client.finishSend();
                } catch (error) {
                    console.error('Exception in uploadFile:', error);
                    reject(error);
                }
            };

            reader.onerror = () => {
                reject(new Error('Error reading file'));
            };

            reader.readAsArrayBuffer(file);
        });
    }
}

// Debug: Check the imported chat module
console.log('Imported chat module:', chat);
console.log('Available chat properties:', Object.keys(chat));
console.log('ChatService:', chat.ChatService);
console.log('SessionRequest:', chat.SessionRequest);

export const chatClient = new ChatClient();