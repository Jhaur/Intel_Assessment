import os
import subprocess
from pathlib import Path

def generate_protos():
    # Get the directory of this script
    current_dir = Path(__file__).parent
    proto_dir = current_dir / 'protos'
    
    # Command to generate Python code from proto file
    proto_file = proto_dir / 'chat.proto'
    output_dir = current_dir
    
    command = [
        'python', '-m', 'grpc_tools.protoc',
        '--experimental_allow_proto3_optional',  # Add this flag
        f'--proto_path={proto_dir}',
        f'--python_out={output_dir}',
        f'--grpc_python_out={output_dir}',
        str(proto_file)
    ]
    
    try:
        result = subprocess.run(command, check=True, capture_output=True, text=True)
        print("Successfully generated protobuf code")
        if result.stdout:
            print("Output:", result.stdout)
    except subprocess.CalledProcessError as e:
        print(f"Error generating protobuf code:")
        print(f"stdout: {e.stdout}")
        print(f"stderr: {e.stderr}")
        raise

if __name__ == '__main__':
    generate_protos()