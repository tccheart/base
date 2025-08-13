/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
(window || global).math = (function($protobuf) {
    "use strict";

    // Common aliases
    var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
    
    // Exported root namespace
    var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});
    
    $root.math = (function() {
    
        /**
         * Namespace math.
         * @exports math
         * @namespace
         */
        var math = {};
    
        math.proto = (function() {
    
            /**
             * Namespace proto.
             * @memberof math
             * @namespace
             */
            var proto = {};
    
            /**
             * ModuleCommandID enum.
             * @name math.proto.ModuleCommandID
             * @enum {number}
             * @property {number} kSelectSubGame=1 kSelectSubGame value
             * @property {number} kSelectVolatile=2 kSelectVolatile value
             * @property {number} kSpinIndex=3 kSpinIndex value
             * @property {number} kSetCollectCnt=4 kSetCollectCnt value
             * @property {number} kSetMultiBet=5 kSetMultiBet value
             * @property {number} kExtraData=6 kExtraData value
             * @property {number} kCheatCode=7 kCheatCode value
             */
            proto.ModuleCommandID = (function() {
                var valuesById = {}, values = Object.create(valuesById);
                values[valuesById[1] = "kSelectSubGame"] = 1;
                values[valuesById[2] = "kSelectVolatile"] = 2;
                values[valuesById[3] = "kSpinIndex"] = 3;
                values[valuesById[4] = "kSetCollectCnt"] = 4;
                values[valuesById[5] = "kSetMultiBet"] = 5;
                values[valuesById[6] = "kExtraData"] = 6;
                values[valuesById[7] = "kCheatCode"] = 7;
                return values;
            })();
    
            proto.ModuleCommandHeader = (function() {
    
                /**
                 * Properties of a ModuleCommandHeader.
                 * @memberof math.proto
                 * @interface IModuleCommandHeader
                 * @property {math.proto.ModuleCommandID} id ModuleCommandHeader id
                 */
    
                /**
                 * Constructs a new ModuleCommandHeader.
                 * @memberof math.proto
                 * @classdesc Represents a ModuleCommandHeader.
                 * @implements IModuleCommandHeader
                 * @constructor
                 * @param {math.proto.IModuleCommandHeader=} [properties] Properties to set
                 */
                function ModuleCommandHeader(properties) {
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * ModuleCommandHeader id.
                 * @member {math.proto.ModuleCommandID} id
                 * @memberof math.proto.ModuleCommandHeader
                 * @instance
                 */
                ModuleCommandHeader.prototype.id = 1;
    
                /**
                 * Creates a new ModuleCommandHeader instance using the specified properties.
                 * @function create
                 * @memberof math.proto.ModuleCommandHeader
                 * @static
                 * @param {math.proto.IModuleCommandHeader=} [properties] Properties to set
                 * @returns {math.proto.ModuleCommandHeader} ModuleCommandHeader instance
                 */
                ModuleCommandHeader.create = function create(properties) {
                    return new ModuleCommandHeader(properties);
                };
    
                /**
                 * Encodes the specified ModuleCommandHeader message. Does not implicitly {@link math.proto.ModuleCommandHeader.verify|verify} messages.
                 * @function encode
                 * @memberof math.proto.ModuleCommandHeader
                 * @static
                 * @param {math.proto.IModuleCommandHeader} message ModuleCommandHeader message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ModuleCommandHeader.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                    return writer;
                };
    
                /**
                 * Encodes the specified ModuleCommandHeader message, length delimited. Does not implicitly {@link math.proto.ModuleCommandHeader.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof math.proto.ModuleCommandHeader
                 * @static
                 * @param {math.proto.IModuleCommandHeader} message ModuleCommandHeader message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ModuleCommandHeader.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes a ModuleCommandHeader message from the specified reader or buffer.
                 * @function decode
                 * @memberof math.proto.ModuleCommandHeader
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {math.proto.ModuleCommandHeader} ModuleCommandHeader
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ModuleCommandHeader.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.math.proto.ModuleCommandHeader();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.id = reader.int32();
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("id"))
                        throw $util.ProtocolError("missing required 'id'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes a ModuleCommandHeader message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof math.proto.ModuleCommandHeader
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {math.proto.ModuleCommandHeader} ModuleCommandHeader
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ModuleCommandHeader.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies a ModuleCommandHeader message.
                 * @function verify
                 * @memberof math.proto.ModuleCommandHeader
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ModuleCommandHeader.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    switch (message.id) {
                    default:
                        return "id: enum value expected";
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                    case 6:
                    case 7:
                        break;
                    }
                    return null;
                };
    
                /**
                 * Creates a ModuleCommandHeader message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof math.proto.ModuleCommandHeader
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {math.proto.ModuleCommandHeader} ModuleCommandHeader
                 */
                ModuleCommandHeader.fromObject = function fromObject(object) {
                    if (object instanceof $root.math.proto.ModuleCommandHeader)
                        return object;
                    var message = new $root.math.proto.ModuleCommandHeader();
                    switch (object.id) {
                    case "kSelectSubGame":
                    case 1:
                        message.id = 1;
                        break;
                    case "kSelectVolatile":
                    case 2:
                        message.id = 2;
                        break;
                    case "kSpinIndex":
                    case 3:
                        message.id = 3;
                        break;
                    case "kSetCollectCnt":
                    case 4:
                        message.id = 4;
                        break;
                    case "kSetMultiBet":
                    case 5:
                        message.id = 5;
                        break;
                    case "kExtraData":
                    case 6:
                        message.id = 6;
                        break;
                    case "kCheatCode":
                    case 7:
                        message.id = 7;
                        break;
                    }
                    return message;
                };
    
                /**
                 * Creates a plain object from a ModuleCommandHeader message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof math.proto.ModuleCommandHeader
                 * @static
                 * @param {math.proto.ModuleCommandHeader} message ModuleCommandHeader
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ModuleCommandHeader.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.defaults)
                        object.id = options.enums === String ? "kSelectSubGame" : 1;
                    if (message.id != null && message.hasOwnProperty("id"))
                        object.id = options.enums === String ? $root.math.proto.ModuleCommandID[message.id] : message.id;
                    return object;
                };
    
                /**
                 * Converts this ModuleCommandHeader to JSON.
                 * @function toJSON
                 * @memberof math.proto.ModuleCommandHeader
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ModuleCommandHeader.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return ModuleCommandHeader;
            })();
    
            proto.SelectSubGameCommand = (function() {
    
                /**
                 * Properties of a SelectSubGameCommand.
                 * @memberof math.proto
                 * @interface ISelectSubGameCommand
                 * @property {math.proto.ModuleCommandID} id SelectSubGameCommand id
                 * @property {Array.<number>|null} [sub_game_id] SelectSubGameCommand sub_game_id
                 */
    
                /**
                 * Constructs a new SelectSubGameCommand.
                 * @memberof math.proto
                 * @classdesc Represents a SelectSubGameCommand.
                 * @implements ISelectSubGameCommand
                 * @constructor
                 * @param {math.proto.ISelectSubGameCommand=} [properties] Properties to set
                 */
                function SelectSubGameCommand(properties) {
                    this.sub_game_id = [];
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * SelectSubGameCommand id.
                 * @member {math.proto.ModuleCommandID} id
                 * @memberof math.proto.SelectSubGameCommand
                 * @instance
                 */
                SelectSubGameCommand.prototype.id = 1;
    
                /**
                 * SelectSubGameCommand sub_game_id.
                 * @member {Array.<number>} sub_game_id
                 * @memberof math.proto.SelectSubGameCommand
                 * @instance
                 */
                SelectSubGameCommand.prototype.sub_game_id = $util.emptyArray;
    
                /**
                 * Creates a new SelectSubGameCommand instance using the specified properties.
                 * @function create
                 * @memberof math.proto.SelectSubGameCommand
                 * @static
                 * @param {math.proto.ISelectSubGameCommand=} [properties] Properties to set
                 * @returns {math.proto.SelectSubGameCommand} SelectSubGameCommand instance
                 */
                SelectSubGameCommand.create = function create(properties) {
                    return new SelectSubGameCommand(properties);
                };
    
                /**
                 * Encodes the specified SelectSubGameCommand message. Does not implicitly {@link math.proto.SelectSubGameCommand.verify|verify} messages.
                 * @function encode
                 * @memberof math.proto.SelectSubGameCommand
                 * @static
                 * @param {math.proto.ISelectSubGameCommand} message SelectSubGameCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SelectSubGameCommand.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                    if (message.sub_game_id != null && message.sub_game_id.length)
                        for (var i = 0; i < message.sub_game_id.length; ++i)
                            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.sub_game_id[i]);
                    return writer;
                };
    
                /**
                 * Encodes the specified SelectSubGameCommand message, length delimited. Does not implicitly {@link math.proto.SelectSubGameCommand.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof math.proto.SelectSubGameCommand
                 * @static
                 * @param {math.proto.ISelectSubGameCommand} message SelectSubGameCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SelectSubGameCommand.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes a SelectSubGameCommand message from the specified reader or buffer.
                 * @function decode
                 * @memberof math.proto.SelectSubGameCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {math.proto.SelectSubGameCommand} SelectSubGameCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SelectSubGameCommand.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.math.proto.SelectSubGameCommand();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.id = reader.int32();
                            break;
                        case 2:
                            if (!(message.sub_game_id && message.sub_game_id.length))
                                message.sub_game_id = [];
                            if ((tag & 7) === 2) {
                                var end2 = reader.uint32() + reader.pos;
                                while (reader.pos < end2)
                                    message.sub_game_id.push(reader.uint32());
                            } else
                                message.sub_game_id.push(reader.uint32());
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("id"))
                        throw $util.ProtocolError("missing required 'id'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes a SelectSubGameCommand message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof math.proto.SelectSubGameCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {math.proto.SelectSubGameCommand} SelectSubGameCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SelectSubGameCommand.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies a SelectSubGameCommand message.
                 * @function verify
                 * @memberof math.proto.SelectSubGameCommand
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SelectSubGameCommand.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    switch (message.id) {
                    default:
                        return "id: enum value expected";
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                    case 6:
                    case 7:
                        break;
                    }
                    if (message.sub_game_id != null && message.hasOwnProperty("sub_game_id")) {
                        if (!Array.isArray(message.sub_game_id))
                            return "sub_game_id: array expected";
                        for (var i = 0; i < message.sub_game_id.length; ++i)
                            if (!$util.isInteger(message.sub_game_id[i]))
                                return "sub_game_id: integer[] expected";
                    }
                    return null;
                };
    
                /**
                 * Creates a SelectSubGameCommand message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof math.proto.SelectSubGameCommand
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {math.proto.SelectSubGameCommand} SelectSubGameCommand
                 */
                SelectSubGameCommand.fromObject = function fromObject(object) {
                    if (object instanceof $root.math.proto.SelectSubGameCommand)
                        return object;
                    var message = new $root.math.proto.SelectSubGameCommand();
                    switch (object.id) {
                    case "kSelectSubGame":
                    case 1:
                        message.id = 1;
                        break;
                    case "kSelectVolatile":
                    case 2:
                        message.id = 2;
                        break;
                    case "kSpinIndex":
                    case 3:
                        message.id = 3;
                        break;
                    case "kSetCollectCnt":
                    case 4:
                        message.id = 4;
                        break;
                    case "kSetMultiBet":
                    case 5:
                        message.id = 5;
                        break;
                    case "kExtraData":
                    case 6:
                        message.id = 6;
                        break;
                    case "kCheatCode":
                    case 7:
                        message.id = 7;
                        break;
                    }
                    if (object.sub_game_id) {
                        if (!Array.isArray(object.sub_game_id))
                            throw TypeError(".math.proto.SelectSubGameCommand.sub_game_id: array expected");
                        message.sub_game_id = [];
                        for (var i = 0; i < object.sub_game_id.length; ++i)
                            message.sub_game_id[i] = object.sub_game_id[i] >>> 0;
                    }
                    return message;
                };
    
                /**
                 * Creates a plain object from a SelectSubGameCommand message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof math.proto.SelectSubGameCommand
                 * @static
                 * @param {math.proto.SelectSubGameCommand} message SelectSubGameCommand
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SelectSubGameCommand.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.arrays || options.defaults)
                        object.sub_game_id = [];
                    if (options.defaults)
                        object.id = options.enums === String ? "kSelectSubGame" : 1;
                    if (message.id != null && message.hasOwnProperty("id"))
                        object.id = options.enums === String ? $root.math.proto.ModuleCommandID[message.id] : message.id;
                    if (message.sub_game_id && message.sub_game_id.length) {
                        object.sub_game_id = [];
                        for (var j = 0; j < message.sub_game_id.length; ++j)
                            object.sub_game_id[j] = message.sub_game_id[j];
                    }
                    return object;
                };
    
                /**
                 * Converts this SelectSubGameCommand to JSON.
                 * @function toJSON
                 * @memberof math.proto.SelectSubGameCommand
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SelectSubGameCommand.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return SelectSubGameCommand;
            })();
    
            proto.SelectVolatileCommand = (function() {
    
                /**
                 * Properties of a SelectVolatileCommand.
                 * @memberof math.proto
                 * @interface ISelectVolatileCommand
                 * @property {math.proto.ModuleCommandID} id SelectVolatileCommand id
                 * @property {number} volatile_id SelectVolatileCommand volatile_id
                 */
    
                /**
                 * Constructs a new SelectVolatileCommand.
                 * @memberof math.proto
                 * @classdesc Represents a SelectVolatileCommand.
                 * @implements ISelectVolatileCommand
                 * @constructor
                 * @param {math.proto.ISelectVolatileCommand=} [properties] Properties to set
                 */
                function SelectVolatileCommand(properties) {
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * SelectVolatileCommand id.
                 * @member {math.proto.ModuleCommandID} id
                 * @memberof math.proto.SelectVolatileCommand
                 * @instance
                 */
                SelectVolatileCommand.prototype.id = 2;
    
                /**
                 * SelectVolatileCommand volatile_id.
                 * @member {number} volatile_id
                 * @memberof math.proto.SelectVolatileCommand
                 * @instance
                 */
                SelectVolatileCommand.prototype.volatile_id = 0;
    
                /**
                 * Creates a new SelectVolatileCommand instance using the specified properties.
                 * @function create
                 * @memberof math.proto.SelectVolatileCommand
                 * @static
                 * @param {math.proto.ISelectVolatileCommand=} [properties] Properties to set
                 * @returns {math.proto.SelectVolatileCommand} SelectVolatileCommand instance
                 */
                SelectVolatileCommand.create = function create(properties) {
                    return new SelectVolatileCommand(properties);
                };
    
                /**
                 * Encodes the specified SelectVolatileCommand message. Does not implicitly {@link math.proto.SelectVolatileCommand.verify|verify} messages.
                 * @function encode
                 * @memberof math.proto.SelectVolatileCommand
                 * @static
                 * @param {math.proto.ISelectVolatileCommand} message SelectVolatileCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SelectVolatileCommand.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.volatile_id);
                    return writer;
                };
    
                /**
                 * Encodes the specified SelectVolatileCommand message, length delimited. Does not implicitly {@link math.proto.SelectVolatileCommand.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof math.proto.SelectVolatileCommand
                 * @static
                 * @param {math.proto.ISelectVolatileCommand} message SelectVolatileCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SelectVolatileCommand.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes a SelectVolatileCommand message from the specified reader or buffer.
                 * @function decode
                 * @memberof math.proto.SelectVolatileCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {math.proto.SelectVolatileCommand} SelectVolatileCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SelectVolatileCommand.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.math.proto.SelectVolatileCommand();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.id = reader.int32();
                            break;
                        case 2:
                            message.volatile_id = reader.uint32();
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("id"))
                        throw $util.ProtocolError("missing required 'id'", { instance: message });
                    if (!message.hasOwnProperty("volatile_id"))
                        throw $util.ProtocolError("missing required 'volatile_id'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes a SelectVolatileCommand message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof math.proto.SelectVolatileCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {math.proto.SelectVolatileCommand} SelectVolatileCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SelectVolatileCommand.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies a SelectVolatileCommand message.
                 * @function verify
                 * @memberof math.proto.SelectVolatileCommand
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SelectVolatileCommand.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    switch (message.id) {
                    default:
                        return "id: enum value expected";
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                    case 6:
                    case 7:
                        break;
                    }
                    if (!$util.isInteger(message.volatile_id))
                        return "volatile_id: integer expected";
                    return null;
                };
    
                /**
                 * Creates a SelectVolatileCommand message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof math.proto.SelectVolatileCommand
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {math.proto.SelectVolatileCommand} SelectVolatileCommand
                 */
                SelectVolatileCommand.fromObject = function fromObject(object) {
                    if (object instanceof $root.math.proto.SelectVolatileCommand)
                        return object;
                    var message = new $root.math.proto.SelectVolatileCommand();
                    switch (object.id) {
                    case "kSelectSubGame":
                    case 1:
                        message.id = 1;
                        break;
                    case "kSelectVolatile":
                    case 2:
                        message.id = 2;
                        break;
                    case "kSpinIndex":
                    case 3:
                        message.id = 3;
                        break;
                    case "kSetCollectCnt":
                    case 4:
                        message.id = 4;
                        break;
                    case "kSetMultiBet":
                    case 5:
                        message.id = 5;
                        break;
                    case "kExtraData":
                    case 6:
                        message.id = 6;
                        break;
                    case "kCheatCode":
                    case 7:
                        message.id = 7;
                        break;
                    }
                    if (object.volatile_id != null)
                        message.volatile_id = object.volatile_id >>> 0;
                    return message;
                };
    
                /**
                 * Creates a plain object from a SelectVolatileCommand message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof math.proto.SelectVolatileCommand
                 * @static
                 * @param {math.proto.SelectVolatileCommand} message SelectVolatileCommand
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SelectVolatileCommand.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.defaults) {
                        object.id = options.enums === String ? "kSelectVolatile" : 2;
                        object.volatile_id = 0;
                    }
                    if (message.id != null && message.hasOwnProperty("id"))
                        object.id = options.enums === String ? $root.math.proto.ModuleCommandID[message.id] : message.id;
                    if (message.volatile_id != null && message.hasOwnProperty("volatile_id"))
                        object.volatile_id = message.volatile_id;
                    return object;
                };
    
                /**
                 * Converts this SelectVolatileCommand to JSON.
                 * @function toJSON
                 * @memberof math.proto.SelectVolatileCommand
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SelectVolatileCommand.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return SelectVolatileCommand;
            })();
    
            proto.SpinIndexCommand = (function() {
    
                /**
                 * Properties of a SpinIndexCommand.
                 * @memberof math.proto
                 * @interface ISpinIndexCommand
                 * @property {math.proto.ModuleCommandID} id SpinIndexCommand id
                 * @property {number} spin_idx SpinIndexCommand spin_idx
                 */
    
                /**
                 * Constructs a new SpinIndexCommand.
                 * @memberof math.proto
                 * @classdesc Represents a SpinIndexCommand.
                 * @implements ISpinIndexCommand
                 * @constructor
                 * @param {math.proto.ISpinIndexCommand=} [properties] Properties to set
                 */
                function SpinIndexCommand(properties) {
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * SpinIndexCommand id.
                 * @member {math.proto.ModuleCommandID} id
                 * @memberof math.proto.SpinIndexCommand
                 * @instance
                 */
                SpinIndexCommand.prototype.id = 3;
    
                /**
                 * SpinIndexCommand spin_idx.
                 * @member {number} spin_idx
                 * @memberof math.proto.SpinIndexCommand
                 * @instance
                 */
                SpinIndexCommand.prototype.spin_idx = 0;
    
                /**
                 * Creates a new SpinIndexCommand instance using the specified properties.
                 * @function create
                 * @memberof math.proto.SpinIndexCommand
                 * @static
                 * @param {math.proto.ISpinIndexCommand=} [properties] Properties to set
                 * @returns {math.proto.SpinIndexCommand} SpinIndexCommand instance
                 */
                SpinIndexCommand.create = function create(properties) {
                    return new SpinIndexCommand(properties);
                };
    
                /**
                 * Encodes the specified SpinIndexCommand message. Does not implicitly {@link math.proto.SpinIndexCommand.verify|verify} messages.
                 * @function encode
                 * @memberof math.proto.SpinIndexCommand
                 * @static
                 * @param {math.proto.ISpinIndexCommand} message SpinIndexCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SpinIndexCommand.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.spin_idx);
                    return writer;
                };
    
                /**
                 * Encodes the specified SpinIndexCommand message, length delimited. Does not implicitly {@link math.proto.SpinIndexCommand.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof math.proto.SpinIndexCommand
                 * @static
                 * @param {math.proto.ISpinIndexCommand} message SpinIndexCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SpinIndexCommand.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes a SpinIndexCommand message from the specified reader or buffer.
                 * @function decode
                 * @memberof math.proto.SpinIndexCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {math.proto.SpinIndexCommand} SpinIndexCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SpinIndexCommand.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.math.proto.SpinIndexCommand();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.id = reader.int32();
                            break;
                        case 2:
                            message.spin_idx = reader.uint32();
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("id"))
                        throw $util.ProtocolError("missing required 'id'", { instance: message });
                    if (!message.hasOwnProperty("spin_idx"))
                        throw $util.ProtocolError("missing required 'spin_idx'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes a SpinIndexCommand message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof math.proto.SpinIndexCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {math.proto.SpinIndexCommand} SpinIndexCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SpinIndexCommand.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies a SpinIndexCommand message.
                 * @function verify
                 * @memberof math.proto.SpinIndexCommand
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SpinIndexCommand.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    switch (message.id) {
                    default:
                        return "id: enum value expected";
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                    case 6:
                    case 7:
                        break;
                    }
                    if (!$util.isInteger(message.spin_idx))
                        return "spin_idx: integer expected";
                    return null;
                };
    
                /**
                 * Creates a SpinIndexCommand message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof math.proto.SpinIndexCommand
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {math.proto.SpinIndexCommand} SpinIndexCommand
                 */
                SpinIndexCommand.fromObject = function fromObject(object) {
                    if (object instanceof $root.math.proto.SpinIndexCommand)
                        return object;
                    var message = new $root.math.proto.SpinIndexCommand();
                    switch (object.id) {
                    case "kSelectSubGame":
                    case 1:
                        message.id = 1;
                        break;
                    case "kSelectVolatile":
                    case 2:
                        message.id = 2;
                        break;
                    case "kSpinIndex":
                    case 3:
                        message.id = 3;
                        break;
                    case "kSetCollectCnt":
                    case 4:
                        message.id = 4;
                        break;
                    case "kSetMultiBet":
                    case 5:
                        message.id = 5;
                        break;
                    case "kExtraData":
                    case 6:
                        message.id = 6;
                        break;
                    case "kCheatCode":
                    case 7:
                        message.id = 7;
                        break;
                    }
                    if (object.spin_idx != null)
                        message.spin_idx = object.spin_idx >>> 0;
                    return message;
                };
    
                /**
                 * Creates a plain object from a SpinIndexCommand message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof math.proto.SpinIndexCommand
                 * @static
                 * @param {math.proto.SpinIndexCommand} message SpinIndexCommand
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SpinIndexCommand.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.defaults) {
                        object.id = options.enums === String ? "kSpinIndex" : 3;
                        object.spin_idx = 0;
                    }
                    if (message.id != null && message.hasOwnProperty("id"))
                        object.id = options.enums === String ? $root.math.proto.ModuleCommandID[message.id] : message.id;
                    if (message.spin_idx != null && message.hasOwnProperty("spin_idx"))
                        object.spin_idx = message.spin_idx;
                    return object;
                };
    
                /**
                 * Converts this SpinIndexCommand to JSON.
                 * @function toJSON
                 * @memberof math.proto.SpinIndexCommand
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SpinIndexCommand.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return SpinIndexCommand;
            })();
    
            proto.SetCollectCntCommand = (function() {
    
                /**
                 * Properties of a SetCollectCntCommand.
                 * @memberof math.proto
                 * @interface ISetCollectCntCommand
                 * @property {math.proto.ModuleCommandID} id SetCollectCntCommand id
                 * @property {number} CollectCnt SetCollectCntCommand CollectCnt
                 * @property {number} CurrentTotalBet SetCollectCntCommand CurrentTotalBet
                 */
    
                /**
                 * Constructs a new SetCollectCntCommand.
                 * @memberof math.proto
                 * @classdesc Represents a SetCollectCntCommand.
                 * @implements ISetCollectCntCommand
                 * @constructor
                 * @param {math.proto.ISetCollectCntCommand=} [properties] Properties to set
                 */
                function SetCollectCntCommand(properties) {
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * SetCollectCntCommand id.
                 * @member {math.proto.ModuleCommandID} id
                 * @memberof math.proto.SetCollectCntCommand
                 * @instance
                 */
                SetCollectCntCommand.prototype.id = 2;
    
                /**
                 * SetCollectCntCommand CollectCnt.
                 * @member {number} CollectCnt
                 * @memberof math.proto.SetCollectCntCommand
                 * @instance
                 */
                SetCollectCntCommand.prototype.CollectCnt = 0;
    
                /**
                 * SetCollectCntCommand CurrentTotalBet.
                 * @member {number} CurrentTotalBet
                 * @memberof math.proto.SetCollectCntCommand
                 * @instance
                 */
                SetCollectCntCommand.prototype.CurrentTotalBet = 0;
    
                /**
                 * Creates a new SetCollectCntCommand instance using the specified properties.
                 * @function create
                 * @memberof math.proto.SetCollectCntCommand
                 * @static
                 * @param {math.proto.ISetCollectCntCommand=} [properties] Properties to set
                 * @returns {math.proto.SetCollectCntCommand} SetCollectCntCommand instance
                 */
                SetCollectCntCommand.create = function create(properties) {
                    return new SetCollectCntCommand(properties);
                };
    
                /**
                 * Encodes the specified SetCollectCntCommand message. Does not implicitly {@link math.proto.SetCollectCntCommand.verify|verify} messages.
                 * @function encode
                 * @memberof math.proto.SetCollectCntCommand
                 * @static
                 * @param {math.proto.ISetCollectCntCommand} message SetCollectCntCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetCollectCntCommand.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.CollectCnt);
                    writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.CurrentTotalBet);
                    return writer;
                };
    
                /**
                 * Encodes the specified SetCollectCntCommand message, length delimited. Does not implicitly {@link math.proto.SetCollectCntCommand.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof math.proto.SetCollectCntCommand
                 * @static
                 * @param {math.proto.ISetCollectCntCommand} message SetCollectCntCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetCollectCntCommand.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes a SetCollectCntCommand message from the specified reader or buffer.
                 * @function decode
                 * @memberof math.proto.SetCollectCntCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {math.proto.SetCollectCntCommand} SetCollectCntCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetCollectCntCommand.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.math.proto.SetCollectCntCommand();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.id = reader.int32();
                            break;
                        case 2:
                            message.CollectCnt = reader.uint32();
                            break;
                        case 3:
                            message.CurrentTotalBet = reader.uint32();
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("id"))
                        throw $util.ProtocolError("missing required 'id'", { instance: message });
                    if (!message.hasOwnProperty("CollectCnt"))
                        throw $util.ProtocolError("missing required 'CollectCnt'", { instance: message });
                    if (!message.hasOwnProperty("CurrentTotalBet"))
                        throw $util.ProtocolError("missing required 'CurrentTotalBet'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes a SetCollectCntCommand message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof math.proto.SetCollectCntCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {math.proto.SetCollectCntCommand} SetCollectCntCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetCollectCntCommand.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies a SetCollectCntCommand message.
                 * @function verify
                 * @memberof math.proto.SetCollectCntCommand
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SetCollectCntCommand.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    switch (message.id) {
                    default:
                        return "id: enum value expected";
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                    case 6:
                    case 7:
                        break;
                    }
                    if (!$util.isInteger(message.CollectCnt))
                        return "CollectCnt: integer expected";
                    if (!$util.isInteger(message.CurrentTotalBet))
                        return "CurrentTotalBet: integer expected";
                    return null;
                };
    
                /**
                 * Creates a SetCollectCntCommand message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof math.proto.SetCollectCntCommand
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {math.proto.SetCollectCntCommand} SetCollectCntCommand
                 */
                SetCollectCntCommand.fromObject = function fromObject(object) {
                    if (object instanceof $root.math.proto.SetCollectCntCommand)
                        return object;
                    var message = new $root.math.proto.SetCollectCntCommand();
                    switch (object.id) {
                    case "kSelectSubGame":
                    case 1:
                        message.id = 1;
                        break;
                    case "kSelectVolatile":
                    case 2:
                        message.id = 2;
                        break;
                    case "kSpinIndex":
                    case 3:
                        message.id = 3;
                        break;
                    case "kSetCollectCnt":
                    case 4:
                        message.id = 4;
                        break;
                    case "kSetMultiBet":
                    case 5:
                        message.id = 5;
                        break;
                    case "kExtraData":
                    case 6:
                        message.id = 6;
                        break;
                    case "kCheatCode":
                    case 7:
                        message.id = 7;
                        break;
                    }
                    if (object.CollectCnt != null)
                        message.CollectCnt = object.CollectCnt >>> 0;
                    if (object.CurrentTotalBet != null)
                        message.CurrentTotalBet = object.CurrentTotalBet >>> 0;
                    return message;
                };
    
                /**
                 * Creates a plain object from a SetCollectCntCommand message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof math.proto.SetCollectCntCommand
                 * @static
                 * @param {math.proto.SetCollectCntCommand} message SetCollectCntCommand
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SetCollectCntCommand.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.defaults) {
                        object.id = options.enums === String ? "kSelectVolatile" : 2;
                        object.CollectCnt = 0;
                        object.CurrentTotalBet = 0;
                    }
                    if (message.id != null && message.hasOwnProperty("id"))
                        object.id = options.enums === String ? $root.math.proto.ModuleCommandID[message.id] : message.id;
                    if (message.CollectCnt != null && message.hasOwnProperty("CollectCnt"))
                        object.CollectCnt = message.CollectCnt;
                    if (message.CurrentTotalBet != null && message.hasOwnProperty("CurrentTotalBet"))
                        object.CurrentTotalBet = message.CurrentTotalBet;
                    return object;
                };
    
                /**
                 * Converts this SetCollectCntCommand to JSON.
                 * @function toJSON
                 * @memberof math.proto.SetCollectCntCommand
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SetCollectCntCommand.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return SetCollectCntCommand;
            })();
    
            proto.SetMultiBetCommand = (function() {
    
                /**
                 * Properties of a SetMultiBetCommand.
                 * @memberof math.proto
                 * @interface ISetMultiBetCommand
                 * @property {math.proto.ModuleCommandID} id SetMultiBetCommand id
                 * @property {Array.<number>|null} [MultiBetList] SetMultiBetCommand MultiBetList
                 */
    
                /**
                 * Constructs a new SetMultiBetCommand.
                 * @memberof math.proto
                 * @classdesc Represents a SetMultiBetCommand.
                 * @implements ISetMultiBetCommand
                 * @constructor
                 * @param {math.proto.ISetMultiBetCommand=} [properties] Properties to set
                 */
                function SetMultiBetCommand(properties) {
                    this.MultiBetList = [];
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * SetMultiBetCommand id.
                 * @member {math.proto.ModuleCommandID} id
                 * @memberof math.proto.SetMultiBetCommand
                 * @instance
                 */
                SetMultiBetCommand.prototype.id = 5;
    
                /**
                 * SetMultiBetCommand MultiBetList.
                 * @member {Array.<number>} MultiBetList
                 * @memberof math.proto.SetMultiBetCommand
                 * @instance
                 */
                SetMultiBetCommand.prototype.MultiBetList = $util.emptyArray;
    
                /**
                 * Creates a new SetMultiBetCommand instance using the specified properties.
                 * @function create
                 * @memberof math.proto.SetMultiBetCommand
                 * @static
                 * @param {math.proto.ISetMultiBetCommand=} [properties] Properties to set
                 * @returns {math.proto.SetMultiBetCommand} SetMultiBetCommand instance
                 */
                SetMultiBetCommand.create = function create(properties) {
                    return new SetMultiBetCommand(properties);
                };
    
                /**
                 * Encodes the specified SetMultiBetCommand message. Does not implicitly {@link math.proto.SetMultiBetCommand.verify|verify} messages.
                 * @function encode
                 * @memberof math.proto.SetMultiBetCommand
                 * @static
                 * @param {math.proto.ISetMultiBetCommand} message SetMultiBetCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetMultiBetCommand.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                    if (message.MultiBetList != null && message.MultiBetList.length)
                        for (var i = 0; i < message.MultiBetList.length; ++i)
                            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.MultiBetList[i]);
                    return writer;
                };
    
                /**
                 * Encodes the specified SetMultiBetCommand message, length delimited. Does not implicitly {@link math.proto.SetMultiBetCommand.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof math.proto.SetMultiBetCommand
                 * @static
                 * @param {math.proto.ISetMultiBetCommand} message SetMultiBetCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetMultiBetCommand.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes a SetMultiBetCommand message from the specified reader or buffer.
                 * @function decode
                 * @memberof math.proto.SetMultiBetCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {math.proto.SetMultiBetCommand} SetMultiBetCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetMultiBetCommand.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.math.proto.SetMultiBetCommand();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.id = reader.int32();
                            break;
                        case 2:
                            if (!(message.MultiBetList && message.MultiBetList.length))
                                message.MultiBetList = [];
                            if ((tag & 7) === 2) {
                                var end2 = reader.uint32() + reader.pos;
                                while (reader.pos < end2)
                                    message.MultiBetList.push(reader.uint32());
                            } else
                                message.MultiBetList.push(reader.uint32());
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("id"))
                        throw $util.ProtocolError("missing required 'id'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes a SetMultiBetCommand message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof math.proto.SetMultiBetCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {math.proto.SetMultiBetCommand} SetMultiBetCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetMultiBetCommand.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies a SetMultiBetCommand message.
                 * @function verify
                 * @memberof math.proto.SetMultiBetCommand
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SetMultiBetCommand.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    switch (message.id) {
                    default:
                        return "id: enum value expected";
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                    case 6:
                    case 7:
                        break;
                    }
                    if (message.MultiBetList != null && message.hasOwnProperty("MultiBetList")) {
                        if (!Array.isArray(message.MultiBetList))
                            return "MultiBetList: array expected";
                        for (var i = 0; i < message.MultiBetList.length; ++i)
                            if (!$util.isInteger(message.MultiBetList[i]))
                                return "MultiBetList: integer[] expected";
                    }
                    return null;
                };
    
                /**
                 * Creates a SetMultiBetCommand message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof math.proto.SetMultiBetCommand
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {math.proto.SetMultiBetCommand} SetMultiBetCommand
                 */
                SetMultiBetCommand.fromObject = function fromObject(object) {
                    if (object instanceof $root.math.proto.SetMultiBetCommand)
                        return object;
                    var message = new $root.math.proto.SetMultiBetCommand();
                    switch (object.id) {
                    case "kSelectSubGame":
                    case 1:
                        message.id = 1;
                        break;
                    case "kSelectVolatile":
                    case 2:
                        message.id = 2;
                        break;
                    case "kSpinIndex":
                    case 3:
                        message.id = 3;
                        break;
                    case "kSetCollectCnt":
                    case 4:
                        message.id = 4;
                        break;
                    case "kSetMultiBet":
                    case 5:
                        message.id = 5;
                        break;
                    case "kExtraData":
                    case 6:
                        message.id = 6;
                        break;
                    case "kCheatCode":
                    case 7:
                        message.id = 7;
                        break;
                    }
                    if (object.MultiBetList) {
                        if (!Array.isArray(object.MultiBetList))
                            throw TypeError(".math.proto.SetMultiBetCommand.MultiBetList: array expected");
                        message.MultiBetList = [];
                        for (var i = 0; i < object.MultiBetList.length; ++i)
                            message.MultiBetList[i] = object.MultiBetList[i] >>> 0;
                    }
                    return message;
                };
    
                /**
                 * Creates a plain object from a SetMultiBetCommand message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof math.proto.SetMultiBetCommand
                 * @static
                 * @param {math.proto.SetMultiBetCommand} message SetMultiBetCommand
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SetMultiBetCommand.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.arrays || options.defaults)
                        object.MultiBetList = [];
                    if (options.defaults)
                        object.id = options.enums === String ? "kSetMultiBet" : 5;
                    if (message.id != null && message.hasOwnProperty("id"))
                        object.id = options.enums === String ? $root.math.proto.ModuleCommandID[message.id] : message.id;
                    if (message.MultiBetList && message.MultiBetList.length) {
                        object.MultiBetList = [];
                        for (var j = 0; j < message.MultiBetList.length; ++j)
                            object.MultiBetList[j] = message.MultiBetList[j];
                    }
                    return object;
                };
    
                /**
                 * Converts this SetMultiBetCommand to JSON.
                 * @function toJSON
                 * @memberof math.proto.SetMultiBetCommand
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SetMultiBetCommand.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return SetMultiBetCommand;
            })();
    
            proto.ExtraDataCommand = (function() {
    
                /**
                 * Properties of an ExtraDataCommand.
                 * @memberof math.proto
                 * @interface IExtraDataCommand
                 * @property {math.proto.ModuleCommandID} id ExtraDataCommand id
                 * @property {number} index ExtraDataCommand index
                 * @property {Array.<number>|null} [data] ExtraDataCommand data
                 */
    
                /**
                 * Constructs a new ExtraDataCommand.
                 * @memberof math.proto
                 * @classdesc Represents an ExtraDataCommand.
                 * @implements IExtraDataCommand
                 * @constructor
                 * @param {math.proto.IExtraDataCommand=} [properties] Properties to set
                 */
                function ExtraDataCommand(properties) {
                    this.data = [];
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * ExtraDataCommand id.
                 * @member {math.proto.ModuleCommandID} id
                 * @memberof math.proto.ExtraDataCommand
                 * @instance
                 */
                ExtraDataCommand.prototype.id = 6;
    
                /**
                 * ExtraDataCommand index.
                 * @member {number} index
                 * @memberof math.proto.ExtraDataCommand
                 * @instance
                 */
                ExtraDataCommand.prototype.index = 0;
    
                /**
                 * ExtraDataCommand data.
                 * @member {Array.<number>} data
                 * @memberof math.proto.ExtraDataCommand
                 * @instance
                 */
                ExtraDataCommand.prototype.data = $util.emptyArray;
    
                /**
                 * Creates a new ExtraDataCommand instance using the specified properties.
                 * @function create
                 * @memberof math.proto.ExtraDataCommand
                 * @static
                 * @param {math.proto.IExtraDataCommand=} [properties] Properties to set
                 * @returns {math.proto.ExtraDataCommand} ExtraDataCommand instance
                 */
                ExtraDataCommand.create = function create(properties) {
                    return new ExtraDataCommand(properties);
                };
    
                /**
                 * Encodes the specified ExtraDataCommand message. Does not implicitly {@link math.proto.ExtraDataCommand.verify|verify} messages.
                 * @function encode
                 * @memberof math.proto.ExtraDataCommand
                 * @static
                 * @param {math.proto.IExtraDataCommand} message ExtraDataCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ExtraDataCommand.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.index);
                    if (message.data != null && message.data.length)
                        for (var i = 0; i < message.data.length; ++i)
                            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.data[i]);
                    return writer;
                };
    
                /**
                 * Encodes the specified ExtraDataCommand message, length delimited. Does not implicitly {@link math.proto.ExtraDataCommand.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof math.proto.ExtraDataCommand
                 * @static
                 * @param {math.proto.IExtraDataCommand} message ExtraDataCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ExtraDataCommand.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes an ExtraDataCommand message from the specified reader or buffer.
                 * @function decode
                 * @memberof math.proto.ExtraDataCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {math.proto.ExtraDataCommand} ExtraDataCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ExtraDataCommand.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.math.proto.ExtraDataCommand();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.id = reader.int32();
                            break;
                        case 2:
                            message.index = reader.uint32();
                            break;
                        case 3:
                            if (!(message.data && message.data.length))
                                message.data = [];
                            if ((tag & 7) === 2) {
                                var end2 = reader.uint32() + reader.pos;
                                while (reader.pos < end2)
                                    message.data.push(reader.int32());
                            } else
                                message.data.push(reader.int32());
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("id"))
                        throw $util.ProtocolError("missing required 'id'", { instance: message });
                    if (!message.hasOwnProperty("index"))
                        throw $util.ProtocolError("missing required 'index'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes an ExtraDataCommand message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof math.proto.ExtraDataCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {math.proto.ExtraDataCommand} ExtraDataCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ExtraDataCommand.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies an ExtraDataCommand message.
                 * @function verify
                 * @memberof math.proto.ExtraDataCommand
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ExtraDataCommand.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    switch (message.id) {
                    default:
                        return "id: enum value expected";
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                    case 6:
                    case 7:
                        break;
                    }
                    if (!$util.isInteger(message.index))
                        return "index: integer expected";
                    if (message.data != null && message.hasOwnProperty("data")) {
                        if (!Array.isArray(message.data))
                            return "data: array expected";
                        for (var i = 0; i < message.data.length; ++i)
                            if (!$util.isInteger(message.data[i]))
                                return "data: integer[] expected";
                    }
                    return null;
                };
    
                /**
                 * Creates an ExtraDataCommand message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof math.proto.ExtraDataCommand
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {math.proto.ExtraDataCommand} ExtraDataCommand
                 */
                ExtraDataCommand.fromObject = function fromObject(object) {
                    if (object instanceof $root.math.proto.ExtraDataCommand)
                        return object;
                    var message = new $root.math.proto.ExtraDataCommand();
                    switch (object.id) {
                    case "kSelectSubGame":
                    case 1:
                        message.id = 1;
                        break;
                    case "kSelectVolatile":
                    case 2:
                        message.id = 2;
                        break;
                    case "kSpinIndex":
                    case 3:
                        message.id = 3;
                        break;
                    case "kSetCollectCnt":
                    case 4:
                        message.id = 4;
                        break;
                    case "kSetMultiBet":
                    case 5:
                        message.id = 5;
                        break;
                    case "kExtraData":
                    case 6:
                        message.id = 6;
                        break;
                    case "kCheatCode":
                    case 7:
                        message.id = 7;
                        break;
                    }
                    if (object.index != null)
                        message.index = object.index >>> 0;
                    if (object.data) {
                        if (!Array.isArray(object.data))
                            throw TypeError(".math.proto.ExtraDataCommand.data: array expected");
                        message.data = [];
                        for (var i = 0; i < object.data.length; ++i)
                            message.data[i] = object.data[i] | 0;
                    }
                    return message;
                };
    
                /**
                 * Creates a plain object from an ExtraDataCommand message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof math.proto.ExtraDataCommand
                 * @static
                 * @param {math.proto.ExtraDataCommand} message ExtraDataCommand
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ExtraDataCommand.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.arrays || options.defaults)
                        object.data = [];
                    if (options.defaults) {
                        object.id = options.enums === String ? "kExtraData" : 6;
                        object.index = 0;
                    }
                    if (message.id != null && message.hasOwnProperty("id"))
                        object.id = options.enums === String ? $root.math.proto.ModuleCommandID[message.id] : message.id;
                    if (message.index != null && message.hasOwnProperty("index"))
                        object.index = message.index;
                    if (message.data && message.data.length) {
                        object.data = [];
                        for (var j = 0; j < message.data.length; ++j)
                            object.data[j] = message.data[j];
                    }
                    return object;
                };
    
                /**
                 * Converts this ExtraDataCommand to JSON.
                 * @function toJSON
                 * @memberof math.proto.ExtraDataCommand
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ExtraDataCommand.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return ExtraDataCommand;
            })();
    
            proto.CheatCodeCommand = (function() {
    
                /**
                 * Properties of a CheatCodeCommand.
                 * @memberof math.proto
                 * @interface ICheatCodeCommand
                 * @property {math.proto.ModuleCommandID} id CheatCodeCommand id
                 * @property {Array.<number>|null} [rng] CheatCodeCommand rng
                 */
    
                /**
                 * Constructs a new CheatCodeCommand.
                 * @memberof math.proto
                 * @classdesc Represents a CheatCodeCommand.
                 * @implements ICheatCodeCommand
                 * @constructor
                 * @param {math.proto.ICheatCodeCommand=} [properties] Properties to set
                 */
                function CheatCodeCommand(properties) {
                    this.rng = [];
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * CheatCodeCommand id.
                 * @member {math.proto.ModuleCommandID} id
                 * @memberof math.proto.CheatCodeCommand
                 * @instance
                 */
                CheatCodeCommand.prototype.id = 7;
    
                /**
                 * CheatCodeCommand rng.
                 * @member {Array.<number>} rng
                 * @memberof math.proto.CheatCodeCommand
                 * @instance
                 */
                CheatCodeCommand.prototype.rng = $util.emptyArray;
    
                /**
                 * Creates a new CheatCodeCommand instance using the specified properties.
                 * @function create
                 * @memberof math.proto.CheatCodeCommand
                 * @static
                 * @param {math.proto.ICheatCodeCommand=} [properties] Properties to set
                 * @returns {math.proto.CheatCodeCommand} CheatCodeCommand instance
                 */
                CheatCodeCommand.create = function create(properties) {
                    return new CheatCodeCommand(properties);
                };
    
                /**
                 * Encodes the specified CheatCodeCommand message. Does not implicitly {@link math.proto.CheatCodeCommand.verify|verify} messages.
                 * @function encode
                 * @memberof math.proto.CheatCodeCommand
                 * @static
                 * @param {math.proto.ICheatCodeCommand} message CheatCodeCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CheatCodeCommand.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                    if (message.rng != null && message.rng.length)
                        for (var i = 0; i < message.rng.length; ++i)
                            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.rng[i]);
                    return writer;
                };
    
                /**
                 * Encodes the specified CheatCodeCommand message, length delimited. Does not implicitly {@link math.proto.CheatCodeCommand.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof math.proto.CheatCodeCommand
                 * @static
                 * @param {math.proto.ICheatCodeCommand} message CheatCodeCommand message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CheatCodeCommand.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes a CheatCodeCommand message from the specified reader or buffer.
                 * @function decode
                 * @memberof math.proto.CheatCodeCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {math.proto.CheatCodeCommand} CheatCodeCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CheatCodeCommand.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.math.proto.CheatCodeCommand();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.id = reader.int32();
                            break;
                        case 2:
                            if (!(message.rng && message.rng.length))
                                message.rng = [];
                            if ((tag & 7) === 2) {
                                var end2 = reader.uint32() + reader.pos;
                                while (reader.pos < end2)
                                    message.rng.push(reader.uint32());
                            } else
                                message.rng.push(reader.uint32());
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("id"))
                        throw $util.ProtocolError("missing required 'id'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes a CheatCodeCommand message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof math.proto.CheatCodeCommand
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {math.proto.CheatCodeCommand} CheatCodeCommand
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CheatCodeCommand.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies a CheatCodeCommand message.
                 * @function verify
                 * @memberof math.proto.CheatCodeCommand
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                CheatCodeCommand.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    switch (message.id) {
                    default:
                        return "id: enum value expected";
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                    case 6:
                    case 7:
                        break;
                    }
                    if (message.rng != null && message.hasOwnProperty("rng")) {
                        if (!Array.isArray(message.rng))
                            return "rng: array expected";
                        for (var i = 0; i < message.rng.length; ++i)
                            if (!$util.isInteger(message.rng[i]))
                                return "rng: integer[] expected";
                    }
                    return null;
                };
    
                /**
                 * Creates a CheatCodeCommand message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof math.proto.CheatCodeCommand
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {math.proto.CheatCodeCommand} CheatCodeCommand
                 */
                CheatCodeCommand.fromObject = function fromObject(object) {
                    if (object instanceof $root.math.proto.CheatCodeCommand)
                        return object;
                    var message = new $root.math.proto.CheatCodeCommand();
                    switch (object.id) {
                    case "kSelectSubGame":
                    case 1:
                        message.id = 1;
                        break;
                    case "kSelectVolatile":
                    case 2:
                        message.id = 2;
                        break;
                    case "kSpinIndex":
                    case 3:
                        message.id = 3;
                        break;
                    case "kSetCollectCnt":
                    case 4:
                        message.id = 4;
                        break;
                    case "kSetMultiBet":
                    case 5:
                        message.id = 5;
                        break;
                    case "kExtraData":
                    case 6:
                        message.id = 6;
                        break;
                    case "kCheatCode":
                    case 7:
                        message.id = 7;
                        break;
                    }
                    if (object.rng) {
                        if (!Array.isArray(object.rng))
                            throw TypeError(".math.proto.CheatCodeCommand.rng: array expected");
                        message.rng = [];
                        for (var i = 0; i < object.rng.length; ++i)
                            message.rng[i] = object.rng[i] >>> 0;
                    }
                    return message;
                };
    
                /**
                 * Creates a plain object from a CheatCodeCommand message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof math.proto.CheatCodeCommand
                 * @static
                 * @param {math.proto.CheatCodeCommand} message CheatCodeCommand
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                CheatCodeCommand.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.arrays || options.defaults)
                        object.rng = [];
                    if (options.defaults)
                        object.id = options.enums === String ? "kCheatCode" : 7;
                    if (message.id != null && message.hasOwnProperty("id"))
                        object.id = options.enums === String ? $root.math.proto.ModuleCommandID[message.id] : message.id;
                    if (message.rng && message.rng.length) {
                        object.rng = [];
                        for (var j = 0; j < message.rng.length; ++j)
                            object.rng[j] = message.rng[j];
                    }
                    return object;
                };
    
                /**
                 * Converts this CheatCodeCommand to JSON.
                 * @function toJSON
                 * @memberof math.proto.CheatCodeCommand
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                CheatCodeCommand.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return CheatCodeCommand;
            })();
    
            return proto;
        })();
    
        return math;
    })();

    return $root;
})(protobuf).math;
