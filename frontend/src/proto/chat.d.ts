import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace chat. */
export namespace chat {

    /** Represents a ChatService */
    class ChatService extends $protobuf.rpc.Service {

        /**
         * Constructs a new ChatService service.
         * @param rpcImpl RPC implementation
         * @param [requestDelimited=false] Whether requests are length-delimited
         * @param [responseDelimited=false] Whether responses are length-delimited
         */
        constructor(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean);

        /**
         * Creates new ChatService service using the specified rpc implementation.
         * @param rpcImpl RPC implementation
         * @param [requestDelimited=false] Whether requests are length-delimited
         * @param [responseDelimited=false] Whether responses are length-delimited
         * @returns RPC service. Useful where requests and/or responses are streamed.
         */
        public static create(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean): ChatService;

        /**
         * Calls SendMessage.
         * @param request ChatMessage message or plain object
         * @param callback Node-style callback called with the error, if any, and ChatResponse
         */
        public sendMessage(request: chat.IChatMessage, callback: chat.ChatService.SendMessageCallback): void;

        /**
         * Calls SendMessage.
         * @param request ChatMessage message or plain object
         * @returns Promise
         */
        public sendMessage(request: chat.IChatMessage): Promise<chat.ChatResponse>;

        /**
         * Calls UploadFile.
         * @param request FileUpload message or plain object
         * @param callback Node-style callback called with the error, if any, and FileResponse
         */
        public uploadFile(request: chat.IFileUpload, callback: chat.ChatService.UploadFileCallback): void;

        /**
         * Calls UploadFile.
         * @param request FileUpload message or plain object
         * @returns Promise
         */
        public uploadFile(request: chat.IFileUpload): Promise<chat.FileResponse>;

        /**
         * Calls StartSession.
         * @param request SessionRequest message or plain object
         * @param callback Node-style callback called with the error, if any, and SessionResponse
         */
        public startSession(request: chat.ISessionRequest, callback: chat.ChatService.StartSessionCallback): void;

        /**
         * Calls StartSession.
         * @param request SessionRequest message or plain object
         * @returns Promise
         */
        public startSession(request: chat.ISessionRequest): Promise<chat.SessionResponse>;
    }

    namespace ChatService {

        /**
         * Callback as used by {@link chat.ChatService#sendMessage}.
         * @param error Error, if any
         * @param [response] ChatResponse
         */
        type SendMessageCallback = (error: (Error|null), response?: chat.ChatResponse) => void;

        /**
         * Callback as used by {@link chat.ChatService#uploadFile}.
         * @param error Error, if any
         * @param [response] FileResponse
         */
        type UploadFileCallback = (error: (Error|null), response?: chat.FileResponse) => void;

        /**
         * Callback as used by {@link chat.ChatService#startSession}.
         * @param error Error, if any
         * @param [response] SessionResponse
         */
        type StartSessionCallback = (error: (Error|null), response?: chat.SessionResponse) => void;
    }

    /** Properties of a ChatMessage. */
    interface IChatMessage {

        /** ChatMessage text */
        text?: (string|null);

        /** ChatMessage sessionId */
        sessionId?: (string|null);
    }

    /** Represents a ChatMessage. */
    class ChatMessage implements IChatMessage {

        /**
         * Constructs a new ChatMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: chat.IChatMessage);

        /** ChatMessage text. */
        public text: string;

        /** ChatMessage sessionId. */
        public sessionId: string;

        /**
         * Creates a new ChatMessage instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChatMessage instance
         */
        public static create(properties?: chat.IChatMessage): chat.ChatMessage;

        /**
         * Encodes the specified ChatMessage message. Does not implicitly {@link chat.ChatMessage.verify|verify} messages.
         * @param message ChatMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: chat.IChatMessage, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ChatMessage message, length delimited. Does not implicitly {@link chat.ChatMessage.verify|verify} messages.
         * @param message ChatMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: chat.IChatMessage, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): chat.ChatMessage;

        /**
         * Decodes a ChatMessage message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): chat.ChatMessage;

        /**
         * Verifies a ChatMessage message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ChatMessage message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ChatMessage
         */
        public static fromObject(object: { [k: string]: any }): chat.ChatMessage;

        /**
         * Creates a plain object from a ChatMessage message. Also converts values to other types if specified.
         * @param message ChatMessage
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: chat.ChatMessage, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ChatMessage to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ChatMessage
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ChatResponse. */
    interface IChatResponse {

        /** ChatResponse text */
        text?: (string|null);

        /** ChatResponse success */
        success?: (boolean|null);

        /** ChatResponse errorMessage */
        errorMessage?: (string|null);
    }

    /** Represents a ChatResponse. */
    class ChatResponse implements IChatResponse {

        /**
         * Constructs a new ChatResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: chat.IChatResponse);

        /** ChatResponse text. */
        public text: string;

        /** ChatResponse success. */
        public success: boolean;

        /** ChatResponse errorMessage. */
        public errorMessage: string;

        /**
         * Creates a new ChatResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChatResponse instance
         */
        public static create(properties?: chat.IChatResponse): chat.ChatResponse;

        /**
         * Encodes the specified ChatResponse message. Does not implicitly {@link chat.ChatResponse.verify|verify} messages.
         * @param message ChatResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: chat.IChatResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ChatResponse message, length delimited. Does not implicitly {@link chat.ChatResponse.verify|verify} messages.
         * @param message ChatResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: chat.IChatResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChatResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): chat.ChatResponse;

        /**
         * Decodes a ChatResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChatResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): chat.ChatResponse;

        /**
         * Verifies a ChatResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ChatResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ChatResponse
         */
        public static fromObject(object: { [k: string]: any }): chat.ChatResponse;

        /**
         * Creates a plain object from a ChatResponse message. Also converts values to other types if specified.
         * @param message ChatResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: chat.ChatResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ChatResponse to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ChatResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileUpload. */
    interface IFileUpload {

        /** FileUpload info */
        info?: (chat.IFileInfo|null);

        /** FileUpload chunk */
        chunk?: (Uint8Array|null);

        /** FileUpload sessionId */
        sessionId?: (string|null);
    }

    /** Represents a FileUpload. */
    class FileUpload implements IFileUpload {

        /**
         * Constructs a new FileUpload.
         * @param [properties] Properties to set
         */
        constructor(properties?: chat.IFileUpload);

        /** FileUpload info. */
        public info?: (chat.IFileInfo|null);

        /** FileUpload chunk. */
        public chunk?: (Uint8Array|null);

        /** FileUpload sessionId. */
        public sessionId: string;

        /** FileUpload data. */
        public data?: ("info"|"chunk");

        /**
         * Creates a new FileUpload instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FileUpload instance
         */
        public static create(properties?: chat.IFileUpload): chat.FileUpload;

        /**
         * Encodes the specified FileUpload message. Does not implicitly {@link chat.FileUpload.verify|verify} messages.
         * @param message FileUpload message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: chat.IFileUpload, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FileUpload message, length delimited. Does not implicitly {@link chat.FileUpload.verify|verify} messages.
         * @param message FileUpload message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: chat.IFileUpload, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileUpload message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileUpload
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): chat.FileUpload;

        /**
         * Decodes a FileUpload message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FileUpload
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): chat.FileUpload;

        /**
         * Verifies a FileUpload message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FileUpload message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FileUpload
         */
        public static fromObject(object: { [k: string]: any }): chat.FileUpload;

        /**
         * Creates a plain object from a FileUpload message. Also converts values to other types if specified.
         * @param message FileUpload
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: chat.FileUpload, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FileUpload to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for FileUpload
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileInfo. */
    interface IFileInfo {

        /** FileInfo filename */
        filename?: (string|null);

        /** FileInfo contentType */
        contentType?: (string|null);
    }

    /** Represents a FileInfo. */
    class FileInfo implements IFileInfo {

        /**
         * Constructs a new FileInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: chat.IFileInfo);

        /** FileInfo filename. */
        public filename: string;

        /** FileInfo contentType. */
        public contentType: string;

        /**
         * Creates a new FileInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FileInfo instance
         */
        public static create(properties?: chat.IFileInfo): chat.FileInfo;

        /**
         * Encodes the specified FileInfo message. Does not implicitly {@link chat.FileInfo.verify|verify} messages.
         * @param message FileInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: chat.IFileInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FileInfo message, length delimited. Does not implicitly {@link chat.FileInfo.verify|verify} messages.
         * @param message FileInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: chat.IFileInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): chat.FileInfo;

        /**
         * Decodes a FileInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FileInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): chat.FileInfo;

        /**
         * Verifies a FileInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FileInfo message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FileInfo
         */
        public static fromObject(object: { [k: string]: any }): chat.FileInfo;

        /**
         * Creates a plain object from a FileInfo message. Also converts values to other types if specified.
         * @param message FileInfo
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: chat.FileInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FileInfo to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for FileInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileResponse. */
    interface IFileResponse {

        /** FileResponse success */
        success?: (boolean|null);

        /** FileResponse message */
        message?: (string|null);

        /** FileResponse fileId */
        fileId?: (string|null);
    }

    /** Represents a FileResponse. */
    class FileResponse implements IFileResponse {

        /**
         * Constructs a new FileResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: chat.IFileResponse);

        /** FileResponse success. */
        public success: boolean;

        /** FileResponse message. */
        public message: string;

        /** FileResponse fileId. */
        public fileId: string;

        /**
         * Creates a new FileResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FileResponse instance
         */
        public static create(properties?: chat.IFileResponse): chat.FileResponse;

        /**
         * Encodes the specified FileResponse message. Does not implicitly {@link chat.FileResponse.verify|verify} messages.
         * @param message FileResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: chat.IFileResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FileResponse message, length delimited. Does not implicitly {@link chat.FileResponse.verify|verify} messages.
         * @param message FileResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: chat.IFileResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): chat.FileResponse;

        /**
         * Decodes a FileResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FileResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): chat.FileResponse;

        /**
         * Verifies a FileResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FileResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FileResponse
         */
        public static fromObject(object: { [k: string]: any }): chat.FileResponse;

        /**
         * Creates a plain object from a FileResponse message. Also converts values to other types if specified.
         * @param message FileResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: chat.FileResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FileResponse to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for FileResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SessionRequest. */
    interface ISessionRequest {

        /** SessionRequest clientId */
        clientId?: (string|null);
    }

    /** Represents a SessionRequest. */
    class SessionRequest implements ISessionRequest {

        /**
         * Constructs a new SessionRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: chat.ISessionRequest);

        /** SessionRequest clientId. */
        public clientId: string;

        /**
         * Creates a new SessionRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SessionRequest instance
         */
        public static create(properties?: chat.ISessionRequest): chat.SessionRequest;

        /**
         * Encodes the specified SessionRequest message. Does not implicitly {@link chat.SessionRequest.verify|verify} messages.
         * @param message SessionRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: chat.ISessionRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SessionRequest message, length delimited. Does not implicitly {@link chat.SessionRequest.verify|verify} messages.
         * @param message SessionRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: chat.ISessionRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SessionRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SessionRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): chat.SessionRequest;

        /**
         * Decodes a SessionRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SessionRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): chat.SessionRequest;

        /**
         * Verifies a SessionRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SessionRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SessionRequest
         */
        public static fromObject(object: { [k: string]: any }): chat.SessionRequest;

        /**
         * Creates a plain object from a SessionRequest message. Also converts values to other types if specified.
         * @param message SessionRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: chat.SessionRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SessionRequest to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SessionRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SessionResponse. */
    interface ISessionResponse {

        /** SessionResponse sessionId */
        sessionId?: (string|null);

        /** SessionResponse success */
        success?: (boolean|null);

        /** SessionResponse message */
        message?: (string|null);
    }

    /** Represents a SessionResponse. */
    class SessionResponse implements ISessionResponse {

        /**
         * Constructs a new SessionResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: chat.ISessionResponse);

        /** SessionResponse sessionId. */
        public sessionId: string;

        /** SessionResponse success. */
        public success: boolean;

        /** SessionResponse message. */
        public message: string;

        /**
         * Creates a new SessionResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SessionResponse instance
         */
        public static create(properties?: chat.ISessionResponse): chat.SessionResponse;

        /**
         * Encodes the specified SessionResponse message. Does not implicitly {@link chat.SessionResponse.verify|verify} messages.
         * @param message SessionResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: chat.ISessionResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SessionResponse message, length delimited. Does not implicitly {@link chat.SessionResponse.verify|verify} messages.
         * @param message SessionResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: chat.ISessionResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SessionResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SessionResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): chat.SessionResponse;

        /**
         * Decodes a SessionResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SessionResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): chat.SessionResponse;

        /**
         * Verifies a SessionResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SessionResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SessionResponse
         */
        public static fromObject(object: { [k: string]: any }): chat.SessionResponse;

        /**
         * Creates a plain object from a SessionResponse message. Also converts values to other types if specified.
         * @param message SessionResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: chat.SessionResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SessionResponse to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SessionResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }
}
