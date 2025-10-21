/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import * as $protobuf from "protobufjs/minimal";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const chat = $root.chat = (() => {

    /**
     * Namespace chat.
     * @exports chat
     * @namespace
     */
    const chat = {};

    chat.ChatService = (function() {

        /**
         * Constructs a new ChatService service.
         * @memberof chat
         * @classdesc Represents a ChatService
         * @extends $protobuf.rpc.Service
         * @constructor
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         */
        function ChatService(rpcImpl, requestDelimited, responseDelimited) {
            $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
        }

        (ChatService.prototype = Object.create($protobuf.rpc.Service.prototype)).constructor = ChatService;

        /**
         * Creates new ChatService service using the specified rpc implementation.
         * @function create
         * @memberof chat.ChatService
         * @static
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         * @returns {ChatService} RPC service. Useful where requests and/or responses are streamed.
         */
        ChatService.create = function create(rpcImpl, requestDelimited, responseDelimited) {
            return new this(rpcImpl, requestDelimited, responseDelimited);
        };

        /**
         * Callback as used by {@link chat.ChatService#sendMessage}.
         * @memberof chat.ChatService
         * @typedef SendMessageCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {chat.ChatResponse} [response] ChatResponse
         */

        /**
         * Calls SendMessage.
         * @function sendMessage
         * @memberof chat.ChatService
         * @instance
         * @param {chat.IChatMessage} request ChatMessage message or plain object
         * @param {chat.ChatService.SendMessageCallback} callback Node-style callback called with the error, if any, and ChatResponse
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ChatService.prototype.sendMessage = function sendMessage(request, callback) {
            return this.rpcCall(sendMessage, $root.chat.ChatMessage, $root.chat.ChatResponse, request, callback);
        }, "name", { value: "SendMessage" });

        /**
         * Calls SendMessage.
         * @function sendMessage
         * @memberof chat.ChatService
         * @instance
         * @param {chat.IChatMessage} request ChatMessage message or plain object
         * @returns {Promise<chat.ChatResponse>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link chat.ChatService#uploadFile}.
         * @memberof chat.ChatService
         * @typedef UploadFileCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {chat.FileResponse} [response] FileResponse
         */

        /**
         * Calls UploadFile.
         * @function uploadFile
         * @memberof chat.ChatService
         * @instance
         * @param {chat.IFileUpload} request FileUpload message or plain object
         * @param {chat.ChatService.UploadFileCallback} callback Node-style callback called with the error, if any, and FileResponse
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ChatService.prototype.uploadFile = function uploadFile(request, callback) {
            return this.rpcCall(uploadFile, $root.chat.FileUpload, $root.chat.FileResponse, request, callback);
        }, "name", { value: "UploadFile" });

        /**
         * Calls UploadFile.
         * @function uploadFile
         * @memberof chat.ChatService
         * @instance
         * @param {chat.IFileUpload} request FileUpload message or plain object
         * @returns {Promise<chat.FileResponse>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link chat.ChatService#startSession}.
         * @memberof chat.ChatService
         * @typedef StartSessionCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {chat.SessionResponse} [response] SessionResponse
         */

        /**
         * Calls StartSession.
         * @function startSession
         * @memberof chat.ChatService
         * @instance
         * @param {chat.ISessionRequest} request SessionRequest message or plain object
         * @param {chat.ChatService.StartSessionCallback} callback Node-style callback called with the error, if any, and SessionResponse
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ChatService.prototype.startSession = function startSession(request, callback) {
            return this.rpcCall(startSession, $root.chat.SessionRequest, $root.chat.SessionResponse, request, callback);
        }, "name", { value: "StartSession" });

        /**
         * Calls StartSession.
         * @function startSession
         * @memberof chat.ChatService
         * @instance
         * @param {chat.ISessionRequest} request SessionRequest message or plain object
         * @returns {Promise<chat.SessionResponse>} Promise
         * @variation 2
         */

        return ChatService;
    })();

    chat.ChatMessage = (function() {

        /**
         * Properties of a ChatMessage.
         * @memberof chat
         * @interface IChatMessage
         * @property {string|null} [text] ChatMessage text
         * @property {string|null} [sessionId] ChatMessage sessionId
         */

        /**
         * Constructs a new ChatMessage.
         * @memberof chat
         * @classdesc Represents a ChatMessage.
         * @implements IChatMessage
         * @constructor
         * @param {chat.IChatMessage=} [properties] Properties to set
         */
        function ChatMessage(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatMessage text.
         * @member {string} text
         * @memberof chat.ChatMessage
         * @instance
         */
        ChatMessage.prototype.text = "";

        /**
         * ChatMessage sessionId.
         * @member {string} sessionId
         * @memberof chat.ChatMessage
         * @instance
         */
        ChatMessage.prototype.sessionId = "";

        /**
         * Creates a new ChatMessage instance using the specified properties.
         * @function create
         * @memberof chat.ChatMessage
         * @static
         * @param {chat.IChatMessage=} [properties] Properties to set
         * @returns {chat.ChatMessage} ChatMessage instance
         */
        ChatMessage.create = function create(properties) {
            return new ChatMessage(properties);
        };

        /**
         * Encodes the specified ChatMessage message. Does not implicitly {@link chat.ChatMessage.verify|verify} messages.
         * @function encode
         * @memberof chat.ChatMessage
         * @static
         * @param {chat.IChatMessage} message ChatMessage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessage.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.text != null && Object.hasOwnProperty.call(message, "text"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.text);
            if (message.sessionId != null && Object.hasOwnProperty.call(message, "sessionId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.sessionId);
            return writer;
        };

        /**
         * Encodes the specified ChatMessage message, length delimited. Does not implicitly {@link chat.ChatMessage.verify|verify} messages.
         * @function encodeDelimited
         * @memberof chat.ChatMessage
         * @static
         * @param {chat.IChatMessage} message ChatMessage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessage.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ChatMessage message from the specified reader or buffer.
         * @function decode
         * @memberof chat.ChatMessage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {chat.ChatMessage} ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessage.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.chat.ChatMessage();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.text = reader.string();
                        break;
                    }
                case 2: {
                        message.sessionId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ChatMessage message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof chat.ChatMessage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {chat.ChatMessage} ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessage.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatMessage message.
         * @function verify
         * @memberof chat.ChatMessage
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatMessage.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.text != null && message.hasOwnProperty("text"))
                if (!$util.isString(message.text))
                    return "text: string expected";
            if (message.sessionId != null && message.hasOwnProperty("sessionId"))
                if (!$util.isString(message.sessionId))
                    return "sessionId: string expected";
            return null;
        };

        /**
         * Creates a ChatMessage message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof chat.ChatMessage
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {chat.ChatMessage} ChatMessage
         */
        ChatMessage.fromObject = function fromObject(object) {
            if (object instanceof $root.chat.ChatMessage)
                return object;
            let message = new $root.chat.ChatMessage();
            if (object.text != null)
                message.text = String(object.text);
            if (object.sessionId != null)
                message.sessionId = String(object.sessionId);
            return message;
        };

        /**
         * Creates a plain object from a ChatMessage message. Also converts values to other types if specified.
         * @function toObject
         * @memberof chat.ChatMessage
         * @static
         * @param {chat.ChatMessage} message ChatMessage
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatMessage.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.text = "";
                object.sessionId = "";
            }
            if (message.text != null && message.hasOwnProperty("text"))
                object.text = message.text;
            if (message.sessionId != null && message.hasOwnProperty("sessionId"))
                object.sessionId = message.sessionId;
            return object;
        };

        /**
         * Converts this ChatMessage to JSON.
         * @function toJSON
         * @memberof chat.ChatMessage
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatMessage.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatMessage
         * @function getTypeUrl
         * @memberof chat.ChatMessage
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatMessage.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/chat.ChatMessage";
        };

        return ChatMessage;
    })();

    chat.ChatResponse = (function() {

        /**
         * Properties of a ChatResponse.
         * @memberof chat
         * @interface IChatResponse
         * @property {string|null} [text] ChatResponse text
         * @property {boolean|null} [success] ChatResponse success
         * @property {string|null} [errorMessage] ChatResponse errorMessage
         */

        /**
         * Constructs a new ChatResponse.
         * @memberof chat
         * @classdesc Represents a ChatResponse.
         * @implements IChatResponse
         * @constructor
         * @param {chat.IChatResponse=} [properties] Properties to set
         */
        function ChatResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatResponse text.
         * @member {string} text
         * @memberof chat.ChatResponse
         * @instance
         */
        ChatResponse.prototype.text = "";

        /**
         * ChatResponse success.
         * @member {boolean} success
         * @memberof chat.ChatResponse
         * @instance
         */
        ChatResponse.prototype.success = false;

        /**
         * ChatResponse errorMessage.
         * @member {string} errorMessage
         * @memberof chat.ChatResponse
         * @instance
         */
        ChatResponse.prototype.errorMessage = "";

        /**
         * Creates a new ChatResponse instance using the specified properties.
         * @function create
         * @memberof chat.ChatResponse
         * @static
         * @param {chat.IChatResponse=} [properties] Properties to set
         * @returns {chat.ChatResponse} ChatResponse instance
         */
        ChatResponse.create = function create(properties) {
            return new ChatResponse(properties);
        };

        /**
         * Encodes the specified ChatResponse message. Does not implicitly {@link chat.ChatResponse.verify|verify} messages.
         * @function encode
         * @memberof chat.ChatResponse
         * @static
         * @param {chat.IChatResponse} message ChatResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.text != null && Object.hasOwnProperty.call(message, "text"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.text);
            if (message.success != null && Object.hasOwnProperty.call(message, "success"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.success);
            if (message.errorMessage != null && Object.hasOwnProperty.call(message, "errorMessage"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.errorMessage);
            return writer;
        };

        /**
         * Encodes the specified ChatResponse message, length delimited. Does not implicitly {@link chat.ChatResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof chat.ChatResponse
         * @static
         * @param {chat.IChatResponse} message ChatResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ChatResponse message from the specified reader or buffer.
         * @function decode
         * @memberof chat.ChatResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {chat.ChatResponse} ChatResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatResponse.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.chat.ChatResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.text = reader.string();
                        break;
                    }
                case 2: {
                        message.success = reader.bool();
                        break;
                    }
                case 3: {
                        message.errorMessage = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ChatResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof chat.ChatResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {chat.ChatResponse} ChatResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatResponse message.
         * @function verify
         * @memberof chat.ChatResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatResponse.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.text != null && message.hasOwnProperty("text"))
                if (!$util.isString(message.text))
                    return "text: string expected";
            if (message.success != null && message.hasOwnProperty("success"))
                if (typeof message.success !== "boolean")
                    return "success: boolean expected";
            if (message.errorMessage != null && message.hasOwnProperty("errorMessage"))
                if (!$util.isString(message.errorMessage))
                    return "errorMessage: string expected";
            return null;
        };

        /**
         * Creates a ChatResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof chat.ChatResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {chat.ChatResponse} ChatResponse
         */
        ChatResponse.fromObject = function fromObject(object) {
            if (object instanceof $root.chat.ChatResponse)
                return object;
            let message = new $root.chat.ChatResponse();
            if (object.text != null)
                message.text = String(object.text);
            if (object.success != null)
                message.success = Boolean(object.success);
            if (object.errorMessage != null)
                message.errorMessage = String(object.errorMessage);
            return message;
        };

        /**
         * Creates a plain object from a ChatResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof chat.ChatResponse
         * @static
         * @param {chat.ChatResponse} message ChatResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.text = "";
                object.success = false;
                object.errorMessage = "";
            }
            if (message.text != null && message.hasOwnProperty("text"))
                object.text = message.text;
            if (message.success != null && message.hasOwnProperty("success"))
                object.success = message.success;
            if (message.errorMessage != null && message.hasOwnProperty("errorMessage"))
                object.errorMessage = message.errorMessage;
            return object;
        };

        /**
         * Converts this ChatResponse to JSON.
         * @function toJSON
         * @memberof chat.ChatResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatResponse
         * @function getTypeUrl
         * @memberof chat.ChatResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/chat.ChatResponse";
        };

        return ChatResponse;
    })();

    chat.FileUpload = (function() {

        /**
         * Properties of a FileUpload.
         * @memberof chat
         * @interface IFileUpload
         * @property {chat.IFileInfo|null} [info] FileUpload info
         * @property {Uint8Array|null} [chunk] FileUpload chunk
         * @property {string|null} [sessionId] FileUpload sessionId
         */

        /**
         * Constructs a new FileUpload.
         * @memberof chat
         * @classdesc Represents a FileUpload.
         * @implements IFileUpload
         * @constructor
         * @param {chat.IFileUpload=} [properties] Properties to set
         */
        function FileUpload(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileUpload info.
         * @member {chat.IFileInfo|null|undefined} info
         * @memberof chat.FileUpload
         * @instance
         */
        FileUpload.prototype.info = null;

        /**
         * FileUpload chunk.
         * @member {Uint8Array|null|undefined} chunk
         * @memberof chat.FileUpload
         * @instance
         */
        FileUpload.prototype.chunk = null;

        /**
         * FileUpload sessionId.
         * @member {string} sessionId
         * @memberof chat.FileUpload
         * @instance
         */
        FileUpload.prototype.sessionId = "";

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * FileUpload data.
         * @member {"info"|"chunk"|undefined} data
         * @memberof chat.FileUpload
         * @instance
         */
        Object.defineProperty(FileUpload.prototype, "data", {
            get: $util.oneOfGetter($oneOfFields = ["info", "chunk"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new FileUpload instance using the specified properties.
         * @function create
         * @memberof chat.FileUpload
         * @static
         * @param {chat.IFileUpload=} [properties] Properties to set
         * @returns {chat.FileUpload} FileUpload instance
         */
        FileUpload.create = function create(properties) {
            return new FileUpload(properties);
        };

        /**
         * Encodes the specified FileUpload message. Does not implicitly {@link chat.FileUpload.verify|verify} messages.
         * @function encode
         * @memberof chat.FileUpload
         * @static
         * @param {chat.IFileUpload} message FileUpload message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileUpload.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.info != null && Object.hasOwnProperty.call(message, "info"))
                $root.chat.FileInfo.encode(message.info, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.chunk != null && Object.hasOwnProperty.call(message, "chunk"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.chunk);
            if (message.sessionId != null && Object.hasOwnProperty.call(message, "sessionId"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.sessionId);
            return writer;
        };

        /**
         * Encodes the specified FileUpload message, length delimited. Does not implicitly {@link chat.FileUpload.verify|verify} messages.
         * @function encodeDelimited
         * @memberof chat.FileUpload
         * @static
         * @param {chat.IFileUpload} message FileUpload message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileUpload.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileUpload message from the specified reader or buffer.
         * @function decode
         * @memberof chat.FileUpload
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {chat.FileUpload} FileUpload
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileUpload.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.chat.FileUpload();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.info = $root.chat.FileInfo.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.chunk = reader.bytes();
                        break;
                    }
                case 3: {
                        message.sessionId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileUpload message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof chat.FileUpload
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {chat.FileUpload} FileUpload
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileUpload.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileUpload message.
         * @function verify
         * @memberof chat.FileUpload
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileUpload.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            let properties = {};
            if (message.info != null && message.hasOwnProperty("info")) {
                properties.data = 1;
                {
                    let error = $root.chat.FileInfo.verify(message.info);
                    if (error)
                        return "info." + error;
                }
            }
            if (message.chunk != null && message.hasOwnProperty("chunk")) {
                if (properties.data === 1)
                    return "data: multiple values";
                properties.data = 1;
                if (!(message.chunk && typeof message.chunk.length === "number" || $util.isString(message.chunk)))
                    return "chunk: buffer expected";
            }
            if (message.sessionId != null && message.hasOwnProperty("sessionId"))
                if (!$util.isString(message.sessionId))
                    return "sessionId: string expected";
            return null;
        };

        /**
         * Creates a FileUpload message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof chat.FileUpload
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {chat.FileUpload} FileUpload
         */
        FileUpload.fromObject = function fromObject(object) {
            if (object instanceof $root.chat.FileUpload)
                return object;
            let message = new $root.chat.FileUpload();
            if (object.info != null) {
                if (typeof object.info !== "object")
                    throw TypeError(".chat.FileUpload.info: object expected");
                message.info = $root.chat.FileInfo.fromObject(object.info);
            }
            if (object.chunk != null)
                if (typeof object.chunk === "string")
                    $util.base64.decode(object.chunk, message.chunk = $util.newBuffer($util.base64.length(object.chunk)), 0);
                else if (object.chunk.length >= 0)
                    message.chunk = object.chunk;
            if (object.sessionId != null)
                message.sessionId = String(object.sessionId);
            return message;
        };

        /**
         * Creates a plain object from a FileUpload message. Also converts values to other types if specified.
         * @function toObject
         * @memberof chat.FileUpload
         * @static
         * @param {chat.FileUpload} message FileUpload
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileUpload.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults)
                object.sessionId = "";
            if (message.info != null && message.hasOwnProperty("info")) {
                object.info = $root.chat.FileInfo.toObject(message.info, options);
                if (options.oneofs)
                    object.data = "info";
            }
            if (message.chunk != null && message.hasOwnProperty("chunk")) {
                object.chunk = options.bytes === String ? $util.base64.encode(message.chunk, 0, message.chunk.length) : options.bytes === Array ? Array.prototype.slice.call(message.chunk) : message.chunk;
                if (options.oneofs)
                    object.data = "chunk";
            }
            if (message.sessionId != null && message.hasOwnProperty("sessionId"))
                object.sessionId = message.sessionId;
            return object;
        };

        /**
         * Converts this FileUpload to JSON.
         * @function toJSON
         * @memberof chat.FileUpload
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileUpload.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileUpload
         * @function getTypeUrl
         * @memberof chat.FileUpload
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileUpload.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/chat.FileUpload";
        };

        return FileUpload;
    })();

    chat.FileInfo = (function() {

        /**
         * Properties of a FileInfo.
         * @memberof chat
         * @interface IFileInfo
         * @property {string|null} [filename] FileInfo filename
         * @property {string|null} [contentType] FileInfo contentType
         */

        /**
         * Constructs a new FileInfo.
         * @memberof chat
         * @classdesc Represents a FileInfo.
         * @implements IFileInfo
         * @constructor
         * @param {chat.IFileInfo=} [properties] Properties to set
         */
        function FileInfo(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileInfo filename.
         * @member {string} filename
         * @memberof chat.FileInfo
         * @instance
         */
        FileInfo.prototype.filename = "";

        /**
         * FileInfo contentType.
         * @member {string} contentType
         * @memberof chat.FileInfo
         * @instance
         */
        FileInfo.prototype.contentType = "";

        /**
         * Creates a new FileInfo instance using the specified properties.
         * @function create
         * @memberof chat.FileInfo
         * @static
         * @param {chat.IFileInfo=} [properties] Properties to set
         * @returns {chat.FileInfo} FileInfo instance
         */
        FileInfo.create = function create(properties) {
            return new FileInfo(properties);
        };

        /**
         * Encodes the specified FileInfo message. Does not implicitly {@link chat.FileInfo.verify|verify} messages.
         * @function encode
         * @memberof chat.FileInfo
         * @static
         * @param {chat.IFileInfo} message FileInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.filename != null && Object.hasOwnProperty.call(message, "filename"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.filename);
            if (message.contentType != null && Object.hasOwnProperty.call(message, "contentType"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.contentType);
            return writer;
        };

        /**
         * Encodes the specified FileInfo message, length delimited. Does not implicitly {@link chat.FileInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof chat.FileInfo
         * @static
         * @param {chat.IFileInfo} message FileInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileInfo message from the specified reader or buffer.
         * @function decode
         * @memberof chat.FileInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {chat.FileInfo} FileInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileInfo.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.chat.FileInfo();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.filename = reader.string();
                        break;
                    }
                case 2: {
                        message.contentType = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof chat.FileInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {chat.FileInfo} FileInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileInfo message.
         * @function verify
         * @memberof chat.FileInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.filename != null && message.hasOwnProperty("filename"))
                if (!$util.isString(message.filename))
                    return "filename: string expected";
            if (message.contentType != null && message.hasOwnProperty("contentType"))
                if (!$util.isString(message.contentType))
                    return "contentType: string expected";
            return null;
        };

        /**
         * Creates a FileInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof chat.FileInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {chat.FileInfo} FileInfo
         */
        FileInfo.fromObject = function fromObject(object) {
            if (object instanceof $root.chat.FileInfo)
                return object;
            let message = new $root.chat.FileInfo();
            if (object.filename != null)
                message.filename = String(object.filename);
            if (object.contentType != null)
                message.contentType = String(object.contentType);
            return message;
        };

        /**
         * Creates a plain object from a FileInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof chat.FileInfo
         * @static
         * @param {chat.FileInfo} message FileInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileInfo.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.filename = "";
                object.contentType = "";
            }
            if (message.filename != null && message.hasOwnProperty("filename"))
                object.filename = message.filename;
            if (message.contentType != null && message.hasOwnProperty("contentType"))
                object.contentType = message.contentType;
            return object;
        };

        /**
         * Converts this FileInfo to JSON.
         * @function toJSON
         * @memberof chat.FileInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileInfo
         * @function getTypeUrl
         * @memberof chat.FileInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/chat.FileInfo";
        };

        return FileInfo;
    })();

    chat.FileResponse = (function() {

        /**
         * Properties of a FileResponse.
         * @memberof chat
         * @interface IFileResponse
         * @property {boolean|null} [success] FileResponse success
         * @property {string|null} [message] FileResponse message
         * @property {string|null} [fileId] FileResponse fileId
         */

        /**
         * Constructs a new FileResponse.
         * @memberof chat
         * @classdesc Represents a FileResponse.
         * @implements IFileResponse
         * @constructor
         * @param {chat.IFileResponse=} [properties] Properties to set
         */
        function FileResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileResponse success.
         * @member {boolean} success
         * @memberof chat.FileResponse
         * @instance
         */
        FileResponse.prototype.success = false;

        /**
         * FileResponse message.
         * @member {string} message
         * @memberof chat.FileResponse
         * @instance
         */
        FileResponse.prototype.message = "";

        /**
         * FileResponse fileId.
         * @member {string} fileId
         * @memberof chat.FileResponse
         * @instance
         */
        FileResponse.prototype.fileId = "";

        /**
         * Creates a new FileResponse instance using the specified properties.
         * @function create
         * @memberof chat.FileResponse
         * @static
         * @param {chat.IFileResponse=} [properties] Properties to set
         * @returns {chat.FileResponse} FileResponse instance
         */
        FileResponse.create = function create(properties) {
            return new FileResponse(properties);
        };

        /**
         * Encodes the specified FileResponse message. Does not implicitly {@link chat.FileResponse.verify|verify} messages.
         * @function encode
         * @memberof chat.FileResponse
         * @static
         * @param {chat.IFileResponse} message FileResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.success != null && Object.hasOwnProperty.call(message, "success"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.success);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            if (message.fileId != null && Object.hasOwnProperty.call(message, "fileId"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.fileId);
            return writer;
        };

        /**
         * Encodes the specified FileResponse message, length delimited. Does not implicitly {@link chat.FileResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof chat.FileResponse
         * @static
         * @param {chat.IFileResponse} message FileResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileResponse message from the specified reader or buffer.
         * @function decode
         * @memberof chat.FileResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {chat.FileResponse} FileResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileResponse.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.chat.FileResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.success = reader.bool();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                case 3: {
                        message.fileId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof chat.FileResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {chat.FileResponse} FileResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileResponse message.
         * @function verify
         * @memberof chat.FileResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileResponse.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.success != null && message.hasOwnProperty("success"))
                if (typeof message.success !== "boolean")
                    return "success: boolean expected";
            if (message.message != null && message.hasOwnProperty("message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            if (message.fileId != null && message.hasOwnProperty("fileId"))
                if (!$util.isString(message.fileId))
                    return "fileId: string expected";
            return null;
        };

        /**
         * Creates a FileResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof chat.FileResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {chat.FileResponse} FileResponse
         */
        FileResponse.fromObject = function fromObject(object) {
            if (object instanceof $root.chat.FileResponse)
                return object;
            let message = new $root.chat.FileResponse();
            if (object.success != null)
                message.success = Boolean(object.success);
            if (object.message != null)
                message.message = String(object.message);
            if (object.fileId != null)
                message.fileId = String(object.fileId);
            return message;
        };

        /**
         * Creates a plain object from a FileResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof chat.FileResponse
         * @static
         * @param {chat.FileResponse} message FileResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.success = false;
                object.message = "";
                object.fileId = "";
            }
            if (message.success != null && message.hasOwnProperty("success"))
                object.success = message.success;
            if (message.message != null && message.hasOwnProperty("message"))
                object.message = message.message;
            if (message.fileId != null && message.hasOwnProperty("fileId"))
                object.fileId = message.fileId;
            return object;
        };

        /**
         * Converts this FileResponse to JSON.
         * @function toJSON
         * @memberof chat.FileResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileResponse
         * @function getTypeUrl
         * @memberof chat.FileResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/chat.FileResponse";
        };

        return FileResponse;
    })();

    chat.SessionRequest = (function() {

        /**
         * Properties of a SessionRequest.
         * @memberof chat
         * @interface ISessionRequest
         * @property {string|null} [clientId] SessionRequest clientId
         */

        /**
         * Constructs a new SessionRequest.
         * @memberof chat
         * @classdesc Represents a SessionRequest.
         * @implements ISessionRequest
         * @constructor
         * @param {chat.ISessionRequest=} [properties] Properties to set
         */
        function SessionRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SessionRequest clientId.
         * @member {string} clientId
         * @memberof chat.SessionRequest
         * @instance
         */
        SessionRequest.prototype.clientId = "";

        /**
         * Creates a new SessionRequest instance using the specified properties.
         * @function create
         * @memberof chat.SessionRequest
         * @static
         * @param {chat.ISessionRequest=} [properties] Properties to set
         * @returns {chat.SessionRequest} SessionRequest instance
         */
        SessionRequest.create = function create(properties) {
            return new SessionRequest(properties);
        };

        /**
         * Encodes the specified SessionRequest message. Does not implicitly {@link chat.SessionRequest.verify|verify} messages.
         * @function encode
         * @memberof chat.SessionRequest
         * @static
         * @param {chat.ISessionRequest} message SessionRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SessionRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.clientId != null && Object.hasOwnProperty.call(message, "clientId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.clientId);
            return writer;
        };

        /**
         * Encodes the specified SessionRequest message, length delimited. Does not implicitly {@link chat.SessionRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof chat.SessionRequest
         * @static
         * @param {chat.ISessionRequest} message SessionRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SessionRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SessionRequest message from the specified reader or buffer.
         * @function decode
         * @memberof chat.SessionRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {chat.SessionRequest} SessionRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SessionRequest.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.chat.SessionRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.clientId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SessionRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof chat.SessionRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {chat.SessionRequest} SessionRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SessionRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SessionRequest message.
         * @function verify
         * @memberof chat.SessionRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SessionRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.clientId != null && message.hasOwnProperty("clientId"))
                if (!$util.isString(message.clientId))
                    return "clientId: string expected";
            return null;
        };

        /**
         * Creates a SessionRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof chat.SessionRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {chat.SessionRequest} SessionRequest
         */
        SessionRequest.fromObject = function fromObject(object) {
            if (object instanceof $root.chat.SessionRequest)
                return object;
            let message = new $root.chat.SessionRequest();
            if (object.clientId != null)
                message.clientId = String(object.clientId);
            return message;
        };

        /**
         * Creates a plain object from a SessionRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof chat.SessionRequest
         * @static
         * @param {chat.SessionRequest} message SessionRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SessionRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults)
                object.clientId = "";
            if (message.clientId != null && message.hasOwnProperty("clientId"))
                object.clientId = message.clientId;
            return object;
        };

        /**
         * Converts this SessionRequest to JSON.
         * @function toJSON
         * @memberof chat.SessionRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SessionRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SessionRequest
         * @function getTypeUrl
         * @memberof chat.SessionRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SessionRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/chat.SessionRequest";
        };

        return SessionRequest;
    })();

    chat.SessionResponse = (function() {

        /**
         * Properties of a SessionResponse.
         * @memberof chat
         * @interface ISessionResponse
         * @property {string|null} [sessionId] SessionResponse sessionId
         * @property {boolean|null} [success] SessionResponse success
         * @property {string|null} [message] SessionResponse message
         */

        /**
         * Constructs a new SessionResponse.
         * @memberof chat
         * @classdesc Represents a SessionResponse.
         * @implements ISessionResponse
         * @constructor
         * @param {chat.ISessionResponse=} [properties] Properties to set
         */
        function SessionResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SessionResponse sessionId.
         * @member {string} sessionId
         * @memberof chat.SessionResponse
         * @instance
         */
        SessionResponse.prototype.sessionId = "";

        /**
         * SessionResponse success.
         * @member {boolean} success
         * @memberof chat.SessionResponse
         * @instance
         */
        SessionResponse.prototype.success = false;

        /**
         * SessionResponse message.
         * @member {string} message
         * @memberof chat.SessionResponse
         * @instance
         */
        SessionResponse.prototype.message = "";

        /**
         * Creates a new SessionResponse instance using the specified properties.
         * @function create
         * @memberof chat.SessionResponse
         * @static
         * @param {chat.ISessionResponse=} [properties] Properties to set
         * @returns {chat.SessionResponse} SessionResponse instance
         */
        SessionResponse.create = function create(properties) {
            return new SessionResponse(properties);
        };

        /**
         * Encodes the specified SessionResponse message. Does not implicitly {@link chat.SessionResponse.verify|verify} messages.
         * @function encode
         * @memberof chat.SessionResponse
         * @static
         * @param {chat.ISessionResponse} message SessionResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SessionResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.sessionId != null && Object.hasOwnProperty.call(message, "sessionId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.sessionId);
            if (message.success != null && Object.hasOwnProperty.call(message, "success"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.success);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.message);
            return writer;
        };

        /**
         * Encodes the specified SessionResponse message, length delimited. Does not implicitly {@link chat.SessionResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof chat.SessionResponse
         * @static
         * @param {chat.ISessionResponse} message SessionResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SessionResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SessionResponse message from the specified reader or buffer.
         * @function decode
         * @memberof chat.SessionResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {chat.SessionResponse} SessionResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SessionResponse.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.chat.SessionResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.sessionId = reader.string();
                        break;
                    }
                case 2: {
                        message.success = reader.bool();
                        break;
                    }
                case 3: {
                        message.message = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SessionResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof chat.SessionResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {chat.SessionResponse} SessionResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SessionResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SessionResponse message.
         * @function verify
         * @memberof chat.SessionResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SessionResponse.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.sessionId != null && message.hasOwnProperty("sessionId"))
                if (!$util.isString(message.sessionId))
                    return "sessionId: string expected";
            if (message.success != null && message.hasOwnProperty("success"))
                if (typeof message.success !== "boolean")
                    return "success: boolean expected";
            if (message.message != null && message.hasOwnProperty("message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            return null;
        };

        /**
         * Creates a SessionResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof chat.SessionResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {chat.SessionResponse} SessionResponse
         */
        SessionResponse.fromObject = function fromObject(object) {
            if (object instanceof $root.chat.SessionResponse)
                return object;
            let message = new $root.chat.SessionResponse();
            if (object.sessionId != null)
                message.sessionId = String(object.sessionId);
            if (object.success != null)
                message.success = Boolean(object.success);
            if (object.message != null)
                message.message = String(object.message);
            return message;
        };

        /**
         * Creates a plain object from a SessionResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof chat.SessionResponse
         * @static
         * @param {chat.SessionResponse} message SessionResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SessionResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.sessionId = "";
                object.success = false;
                object.message = "";
            }
            if (message.sessionId != null && message.hasOwnProperty("sessionId"))
                object.sessionId = message.sessionId;
            if (message.success != null && message.hasOwnProperty("success"))
                object.success = message.success;
            if (message.message != null && message.hasOwnProperty("message"))
                object.message = message.message;
            return object;
        };

        /**
         * Converts this SessionResponse to JSON.
         * @function toJSON
         * @memberof chat.SessionResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SessionResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SessionResponse
         * @function getTypeUrl
         * @memberof chat.SessionResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SessionResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/chat.SessionResponse";
        };

        return SessionResponse;
    })();

    return chat;
})();

export { $root as default };
