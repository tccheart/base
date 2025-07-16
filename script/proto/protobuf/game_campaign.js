/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
(window || global).campaign = (function($protobuf) {
    "use strict";

    // Common aliases
    var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
    
    // Exported root namespace
    var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});
    
    $root.campaign = (function() {
    
        /**
         * Namespace campaign.
         * @exports campaign
         * @namespace
         */
        var campaign = {};
    
        campaign.proto = (function() {
    
            /**
             * Namespace proto.
             * @memberof campaign
             * @namespace
             */
            var proto = {};
    
            /**
             * EMSGID enum.
             * @name campaign.proto.EMSGID
             * @enum {number}
             * @property {number} eCampaignEventCall=117 eCampaignEventCall value
             * @property {number} eCampaignEventRecall=118 eCampaignEventRecall value
             * @property {number} eCampaignInfo=204 eCampaignInfo value
             * @property {number} eCampaignInfoNotify=205 eCampaignInfoNotify value
             */
            proto.EMSGID = (function() {
                var valuesById = {}, values = Object.create(valuesById);
                values[valuesById[117] = "eCampaignEventCall"] = 117;
                values[valuesById[118] = "eCampaignEventRecall"] = 118;
                values[valuesById[204] = "eCampaignInfo"] = 204;
                values[valuesById[205] = "eCampaignInfoNotify"] = 205;
                return values;
            })();
    
            proto.CampaignEventRecall = (function() {
    
                /**
                 * Properties of a CampaignEventRecall.
                 * @memberof campaign.proto
                 * @interface ICampaignEventRecall
                 * @property {campaign.proto.EMSGID} msgid CampaignEventRecall msgid
                 * @property {Array.<string>|null} [campaign_id] CampaignEventRecall campaign_id
                 * @property {Array.<number>|null} [campaign_type] CampaignEventRecall campaign_type
                 * @property {Array.<number>|null} [campaign_status] CampaignEventRecall campaign_status
                 * @property {number|null} [remaining_count] CampaignEventRecall remaining_count
                 */
    
                /**
                 * Constructs a new CampaignEventRecall.
                 * @memberof campaign.proto
                 * @classdesc Represents a CampaignEventRecall.
                 * @implements ICampaignEventRecall
                 * @constructor
                 * @param {campaign.proto.ICampaignEventRecall=} [properties] Properties to set
                 */
                function CampaignEventRecall(properties) {
                    this.campaign_id = [];
                    this.campaign_type = [];
                    this.campaign_status = [];
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * CampaignEventRecall msgid.
                 * @member {campaign.proto.EMSGID} msgid
                 * @memberof campaign.proto.CampaignEventRecall
                 * @instance
                 */
                CampaignEventRecall.prototype.msgid = 118;
    
                /**
                 * CampaignEventRecall campaign_id.
                 * @member {Array.<string>} campaign_id
                 * @memberof campaign.proto.CampaignEventRecall
                 * @instance
                 */
                CampaignEventRecall.prototype.campaign_id = $util.emptyArray;
    
                /**
                 * CampaignEventRecall campaign_type.
                 * @member {Array.<number>} campaign_type
                 * @memberof campaign.proto.CampaignEventRecall
                 * @instance
                 */
                CampaignEventRecall.prototype.campaign_type = $util.emptyArray;
    
                /**
                 * CampaignEventRecall campaign_status.
                 * @member {Array.<number>} campaign_status
                 * @memberof campaign.proto.CampaignEventRecall
                 * @instance
                 */
                CampaignEventRecall.prototype.campaign_status = $util.emptyArray;
    
                /**
                 * CampaignEventRecall remaining_count.
                 * @member {number} remaining_count
                 * @memberof campaign.proto.CampaignEventRecall
                 * @instance
                 */
                CampaignEventRecall.prototype.remaining_count = 0;
    
                /**
                 * Creates a new CampaignEventRecall instance using the specified properties.
                 * @function create
                 * @memberof campaign.proto.CampaignEventRecall
                 * @static
                 * @param {campaign.proto.ICampaignEventRecall=} [properties] Properties to set
                 * @returns {campaign.proto.CampaignEventRecall} CampaignEventRecall instance
                 */
                CampaignEventRecall.create = function create(properties) {
                    return new CampaignEventRecall(properties);
                };
    
                /**
                 * Encodes the specified CampaignEventRecall message. Does not implicitly {@link campaign.proto.CampaignEventRecall.verify|verify} messages.
                 * @function encode
                 * @memberof campaign.proto.CampaignEventRecall
                 * @static
                 * @param {campaign.proto.ICampaignEventRecall} message CampaignEventRecall message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CampaignEventRecall.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.msgid);
                    if (message.campaign_id != null && message.campaign_id.length)
                        for (var i = 0; i < message.campaign_id.length; ++i)
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.campaign_id[i]);
                    if (message.campaign_type != null && message.campaign_type.length)
                        for (var i = 0; i < message.campaign_type.length; ++i)
                            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.campaign_type[i]);
                    if (message.campaign_status != null && message.campaign_status.length)
                        for (var i = 0; i < message.campaign_status.length; ++i)
                            writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.campaign_status[i]);
                    if (message.remaining_count != null && Object.hasOwnProperty.call(message, "remaining_count"))
                        writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.remaining_count);
                    return writer;
                };
    
                /**
                 * Encodes the specified CampaignEventRecall message, length delimited. Does not implicitly {@link campaign.proto.CampaignEventRecall.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof campaign.proto.CampaignEventRecall
                 * @static
                 * @param {campaign.proto.ICampaignEventRecall} message CampaignEventRecall message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CampaignEventRecall.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes a CampaignEventRecall message from the specified reader or buffer.
                 * @function decode
                 * @memberof campaign.proto.CampaignEventRecall
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {campaign.proto.CampaignEventRecall} CampaignEventRecall
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CampaignEventRecall.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.campaign.proto.CampaignEventRecall();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.msgid = reader.int32();
                            break;
                        case 2:
                            if (!(message.campaign_id && message.campaign_id.length))
                                message.campaign_id = [];
                            message.campaign_id.push(reader.string());
                            break;
                        case 3:
                            if (!(message.campaign_type && message.campaign_type.length))
                                message.campaign_type = [];
                            if ((tag & 7) === 2) {
                                var end2 = reader.uint32() + reader.pos;
                                while (reader.pos < end2)
                                    message.campaign_type.push(reader.uint32());
                            } else
                                message.campaign_type.push(reader.uint32());
                            break;
                        case 4:
                            if (!(message.campaign_status && message.campaign_status.length))
                                message.campaign_status = [];
                            if ((tag & 7) === 2) {
                                var end2 = reader.uint32() + reader.pos;
                                while (reader.pos < end2)
                                    message.campaign_status.push(reader.uint32());
                            } else
                                message.campaign_status.push(reader.uint32());
                            break;
                        case 5:
                            message.remaining_count = reader.uint32();
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("msgid"))
                        throw $util.ProtocolError("missing required 'msgid'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes a CampaignEventRecall message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof campaign.proto.CampaignEventRecall
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {campaign.proto.CampaignEventRecall} CampaignEventRecall
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CampaignEventRecall.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies a CampaignEventRecall message.
                 * @function verify
                 * @memberof campaign.proto.CampaignEventRecall
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                CampaignEventRecall.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    switch (message.msgid) {
                    default:
                        return "msgid: enum value expected";
                    case 117:
                    case 118:
                    case 204:
                    case 205:
                        break;
                    }
                    if (message.campaign_id != null && message.hasOwnProperty("campaign_id")) {
                        if (!Array.isArray(message.campaign_id))
                            return "campaign_id: array expected";
                        for (var i = 0; i < message.campaign_id.length; ++i)
                            if (!$util.isString(message.campaign_id[i]))
                                return "campaign_id: string[] expected";
                    }
                    if (message.campaign_type != null && message.hasOwnProperty("campaign_type")) {
                        if (!Array.isArray(message.campaign_type))
                            return "campaign_type: array expected";
                        for (var i = 0; i < message.campaign_type.length; ++i)
                            if (!$util.isInteger(message.campaign_type[i]))
                                return "campaign_type: integer[] expected";
                    }
                    if (message.campaign_status != null && message.hasOwnProperty("campaign_status")) {
                        if (!Array.isArray(message.campaign_status))
                            return "campaign_status: array expected";
                        for (var i = 0; i < message.campaign_status.length; ++i)
                            if (!$util.isInteger(message.campaign_status[i]))
                                return "campaign_status: integer[] expected";
                    }
                    if (message.remaining_count != null && message.hasOwnProperty("remaining_count"))
                        if (!$util.isInteger(message.remaining_count))
                            return "remaining_count: integer expected";
                    return null;
                };
    
                /**
                 * Creates a CampaignEventRecall message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof campaign.proto.CampaignEventRecall
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {campaign.proto.CampaignEventRecall} CampaignEventRecall
                 */
                CampaignEventRecall.fromObject = function fromObject(object) {
                    if (object instanceof $root.campaign.proto.CampaignEventRecall)
                        return object;
                    var message = new $root.campaign.proto.CampaignEventRecall();
                    switch (object.msgid) {
                    case "eCampaignEventCall":
                    case 117:
                        message.msgid = 117;
                        break;
                    case "eCampaignEventRecall":
                    case 118:
                        message.msgid = 118;
                        break;
                    case "eCampaignInfo":
                    case 204:
                        message.msgid = 204;
                        break;
                    case "eCampaignInfoNotify":
                    case 205:
                        message.msgid = 205;
                        break;
                    }
                    if (object.campaign_id) {
                        if (!Array.isArray(object.campaign_id))
                            throw TypeError(".campaign.proto.CampaignEventRecall.campaign_id: array expected");
                        message.campaign_id = [];
                        for (var i = 0; i < object.campaign_id.length; ++i)
                            message.campaign_id[i] = String(object.campaign_id[i]);
                    }
                    if (object.campaign_type) {
                        if (!Array.isArray(object.campaign_type))
                            throw TypeError(".campaign.proto.CampaignEventRecall.campaign_type: array expected");
                        message.campaign_type = [];
                        for (var i = 0; i < object.campaign_type.length; ++i)
                            message.campaign_type[i] = object.campaign_type[i] >>> 0;
                    }
                    if (object.campaign_status) {
                        if (!Array.isArray(object.campaign_status))
                            throw TypeError(".campaign.proto.CampaignEventRecall.campaign_status: array expected");
                        message.campaign_status = [];
                        for (var i = 0; i < object.campaign_status.length; ++i)
                            message.campaign_status[i] = object.campaign_status[i] >>> 0;
                    }
                    if (object.remaining_count != null)
                        message.remaining_count = object.remaining_count >>> 0;
                    return message;
                };
    
                /**
                 * Creates a plain object from a CampaignEventRecall message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof campaign.proto.CampaignEventRecall
                 * @static
                 * @param {campaign.proto.CampaignEventRecall} message CampaignEventRecall
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                CampaignEventRecall.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.arrays || options.defaults) {
                        object.campaign_id = [];
                        object.campaign_type = [];
                        object.campaign_status = [];
                    }
                    if (options.defaults) {
                        object.msgid = options.enums === String ? "eCampaignEventRecall" : 118;
                        object.remaining_count = 0;
                    }
                    if (message.msgid != null && message.hasOwnProperty("msgid"))
                        object.msgid = options.enums === String ? $root.campaign.proto.EMSGID[message.msgid] : message.msgid;
                    if (message.campaign_id && message.campaign_id.length) {
                        object.campaign_id = [];
                        for (var j = 0; j < message.campaign_id.length; ++j)
                            object.campaign_id[j] = message.campaign_id[j];
                    }
                    if (message.campaign_type && message.campaign_type.length) {
                        object.campaign_type = [];
                        for (var j = 0; j < message.campaign_type.length; ++j)
                            object.campaign_type[j] = message.campaign_type[j];
                    }
                    if (message.campaign_status && message.campaign_status.length) {
                        object.campaign_status = [];
                        for (var j = 0; j < message.campaign_status.length; ++j)
                            object.campaign_status[j] = message.campaign_status[j];
                    }
                    if (message.remaining_count != null && message.hasOwnProperty("remaining_count"))
                        object.remaining_count = message.remaining_count;
                    return object;
                };
    
                /**
                 * Converts this CampaignEventRecall to JSON.
                 * @function toJSON
                 * @memberof campaign.proto.CampaignEventRecall
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                CampaignEventRecall.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return CampaignEventRecall;
            })();
    
            proto.NotifiableCampaignInfo = (function() {
    
                /**
                 * Properties of a NotifiableCampaignInfo.
                 * @memberof campaign.proto
                 * @interface INotifiableCampaignInfo
                 * @property {string} campaign_id NotifiableCampaignInfo campaign_id
                 * @property {string|null} [redirect_game_id] NotifiableCampaignInfo redirect_game_id
                 */
    
                /**
                 * Constructs a new NotifiableCampaignInfo.
                 * @memberof campaign.proto
                 * @classdesc Represents a NotifiableCampaignInfo.
                 * @implements INotifiableCampaignInfo
                 * @constructor
                 * @param {campaign.proto.INotifiableCampaignInfo=} [properties] Properties to set
                 */
                function NotifiableCampaignInfo(properties) {
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * NotifiableCampaignInfo campaign_id.
                 * @member {string} campaign_id
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @instance
                 */
                NotifiableCampaignInfo.prototype.campaign_id = "";
    
                /**
                 * NotifiableCampaignInfo redirect_game_id.
                 * @member {string} redirect_game_id
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @instance
                 */
                NotifiableCampaignInfo.prototype.redirect_game_id = "";
    
                /**
                 * Creates a new NotifiableCampaignInfo instance using the specified properties.
                 * @function create
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @static
                 * @param {campaign.proto.INotifiableCampaignInfo=} [properties] Properties to set
                 * @returns {campaign.proto.NotifiableCampaignInfo} NotifiableCampaignInfo instance
                 */
                NotifiableCampaignInfo.create = function create(properties) {
                    return new NotifiableCampaignInfo(properties);
                };
    
                /**
                 * Encodes the specified NotifiableCampaignInfo message. Does not implicitly {@link campaign.proto.NotifiableCampaignInfo.verify|verify} messages.
                 * @function encode
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @static
                 * @param {campaign.proto.INotifiableCampaignInfo} message NotifiableCampaignInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                NotifiableCampaignInfo.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.campaign_id);
                    if (message.redirect_game_id != null && Object.hasOwnProperty.call(message, "redirect_game_id"))
                        writer.uint32(/* id 2, wireType 2 =*/18).string(message.redirect_game_id);
                    return writer;
                };
    
                /**
                 * Encodes the specified NotifiableCampaignInfo message, length delimited. Does not implicitly {@link campaign.proto.NotifiableCampaignInfo.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @static
                 * @param {campaign.proto.INotifiableCampaignInfo} message NotifiableCampaignInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                NotifiableCampaignInfo.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes a NotifiableCampaignInfo message from the specified reader or buffer.
                 * @function decode
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {campaign.proto.NotifiableCampaignInfo} NotifiableCampaignInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                NotifiableCampaignInfo.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.campaign.proto.NotifiableCampaignInfo();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.campaign_id = reader.string();
                            break;
                        case 2:
                            message.redirect_game_id = reader.string();
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("campaign_id"))
                        throw $util.ProtocolError("missing required 'campaign_id'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes a NotifiableCampaignInfo message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {campaign.proto.NotifiableCampaignInfo} NotifiableCampaignInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                NotifiableCampaignInfo.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies a NotifiableCampaignInfo message.
                 * @function verify
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                NotifiableCampaignInfo.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (!$util.isString(message.campaign_id))
                        return "campaign_id: string expected";
                    if (message.redirect_game_id != null && message.hasOwnProperty("redirect_game_id"))
                        if (!$util.isString(message.redirect_game_id))
                            return "redirect_game_id: string expected";
                    return null;
                };
    
                /**
                 * Creates a NotifiableCampaignInfo message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {campaign.proto.NotifiableCampaignInfo} NotifiableCampaignInfo
                 */
                NotifiableCampaignInfo.fromObject = function fromObject(object) {
                    if (object instanceof $root.campaign.proto.NotifiableCampaignInfo)
                        return object;
                    var message = new $root.campaign.proto.NotifiableCampaignInfo();
                    if (object.campaign_id != null)
                        message.campaign_id = String(object.campaign_id);
                    if (object.redirect_game_id != null)
                        message.redirect_game_id = String(object.redirect_game_id);
                    return message;
                };
    
                /**
                 * Creates a plain object from a NotifiableCampaignInfo message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @static
                 * @param {campaign.proto.NotifiableCampaignInfo} message NotifiableCampaignInfo
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                NotifiableCampaignInfo.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.defaults) {
                        object.campaign_id = "";
                        object.redirect_game_id = "";
                    }
                    if (message.campaign_id != null && message.hasOwnProperty("campaign_id"))
                        object.campaign_id = message.campaign_id;
                    if (message.redirect_game_id != null && message.hasOwnProperty("redirect_game_id"))
                        object.redirect_game_id = message.redirect_game_id;
                    return object;
                };
    
                /**
                 * Converts this NotifiableCampaignInfo to JSON.
                 * @function toJSON
                 * @memberof campaign.proto.NotifiableCampaignInfo
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                NotifiableCampaignInfo.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return NotifiableCampaignInfo;
            })();
    
            proto.CampaignInfoNotify = (function() {
    
                /**
                 * Properties of a CampaignInfoNotify.
                 * @memberof campaign.proto
                 * @interface ICampaignInfoNotify
                 * @property {campaign.proto.EMSGID} msgid CampaignInfoNotify msgid
                 * @property {Array.<string>|null} [campaign_list] CampaignInfoNotify campaign_list
                 * @property {Array.<campaign.proto.INotifiableCampaignInfo>|null} [notifiable_campaign_list] CampaignInfoNotify notifiable_campaign_list
                 */
    
                /**
                 * Constructs a new CampaignInfoNotify.
                 * @memberof campaign.proto
                 * @classdesc Represents a CampaignInfoNotify.
                 * @implements ICampaignInfoNotify
                 * @constructor
                 * @param {campaign.proto.ICampaignInfoNotify=} [properties] Properties to set
                 */
                function CampaignInfoNotify(properties) {
                    this.campaign_list = [];
                    this.notifiable_campaign_list = [];
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * CampaignInfoNotify msgid.
                 * @member {campaign.proto.EMSGID} msgid
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @instance
                 */
                CampaignInfoNotify.prototype.msgid = 205;
    
                /**
                 * CampaignInfoNotify campaign_list.
                 * @member {Array.<string>} campaign_list
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @instance
                 */
                CampaignInfoNotify.prototype.campaign_list = $util.emptyArray;
    
                /**
                 * CampaignInfoNotify notifiable_campaign_list.
                 * @member {Array.<campaign.proto.INotifiableCampaignInfo>} notifiable_campaign_list
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @instance
                 */
                CampaignInfoNotify.prototype.notifiable_campaign_list = $util.emptyArray;
    
                /**
                 * Creates a new CampaignInfoNotify instance using the specified properties.
                 * @function create
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @static
                 * @param {campaign.proto.ICampaignInfoNotify=} [properties] Properties to set
                 * @returns {campaign.proto.CampaignInfoNotify} CampaignInfoNotify instance
                 */
                CampaignInfoNotify.create = function create(properties) {
                    return new CampaignInfoNotify(properties);
                };
    
                /**
                 * Encodes the specified CampaignInfoNotify message. Does not implicitly {@link campaign.proto.CampaignInfoNotify.verify|verify} messages.
                 * @function encode
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @static
                 * @param {campaign.proto.ICampaignInfoNotify} message CampaignInfoNotify message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CampaignInfoNotify.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.msgid);
                    if (message.campaign_list != null && message.campaign_list.length)
                        for (var i = 0; i < message.campaign_list.length; ++i)
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.campaign_list[i]);
                    if (message.notifiable_campaign_list != null && message.notifiable_campaign_list.length)
                        for (var i = 0; i < message.notifiable_campaign_list.length; ++i)
                            $root.campaign.proto.NotifiableCampaignInfo.encode(message.notifiable_campaign_list[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
                    return writer;
                };
    
                /**
                 * Encodes the specified CampaignInfoNotify message, length delimited. Does not implicitly {@link campaign.proto.CampaignInfoNotify.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @static
                 * @param {campaign.proto.ICampaignInfoNotify} message CampaignInfoNotify message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CampaignInfoNotify.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes a CampaignInfoNotify message from the specified reader or buffer.
                 * @function decode
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {campaign.proto.CampaignInfoNotify} CampaignInfoNotify
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CampaignInfoNotify.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.campaign.proto.CampaignInfoNotify();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1:
                            message.msgid = reader.int32();
                            break;
                        case 2:
                            if (!(message.campaign_list && message.campaign_list.length))
                                message.campaign_list = [];
                            message.campaign_list.push(reader.string());
                            break;
                        case 3:
                            if (!(message.notifiable_campaign_list && message.notifiable_campaign_list.length))
                                message.notifiable_campaign_list = [];
                            message.notifiable_campaign_list.push($root.campaign.proto.NotifiableCampaignInfo.decode(reader, reader.uint32()));
                            break;
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    if (!message.hasOwnProperty("msgid"))
                        throw $util.ProtocolError("missing required 'msgid'", { instance: message });
                    return message;
                };
    
                /**
                 * Decodes a CampaignInfoNotify message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {campaign.proto.CampaignInfoNotify} CampaignInfoNotify
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CampaignInfoNotify.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies a CampaignInfoNotify message.
                 * @function verify
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                CampaignInfoNotify.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    switch (message.msgid) {
                    default:
                        return "msgid: enum value expected";
                    case 117:
                    case 118:
                    case 204:
                    case 205:
                        break;
                    }
                    if (message.campaign_list != null && message.hasOwnProperty("campaign_list")) {
                        if (!Array.isArray(message.campaign_list))
                            return "campaign_list: array expected";
                        for (var i = 0; i < message.campaign_list.length; ++i)
                            if (!$util.isString(message.campaign_list[i]))
                                return "campaign_list: string[] expected";
                    }
                    if (message.notifiable_campaign_list != null && message.hasOwnProperty("notifiable_campaign_list")) {
                        if (!Array.isArray(message.notifiable_campaign_list))
                            return "notifiable_campaign_list: array expected";
                        for (var i = 0; i < message.notifiable_campaign_list.length; ++i) {
                            var error = $root.campaign.proto.NotifiableCampaignInfo.verify(message.notifiable_campaign_list[i]);
                            if (error)
                                return "notifiable_campaign_list." + error;
                        }
                    }
                    return null;
                };
    
                /**
                 * Creates a CampaignInfoNotify message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {campaign.proto.CampaignInfoNotify} CampaignInfoNotify
                 */
                CampaignInfoNotify.fromObject = function fromObject(object) {
                    if (object instanceof $root.campaign.proto.CampaignInfoNotify)
                        return object;
                    var message = new $root.campaign.proto.CampaignInfoNotify();
                    switch (object.msgid) {
                    case "eCampaignEventCall":
                    case 117:
                        message.msgid = 117;
                        break;
                    case "eCampaignEventRecall":
                    case 118:
                        message.msgid = 118;
                        break;
                    case "eCampaignInfo":
                    case 204:
                        message.msgid = 204;
                        break;
                    case "eCampaignInfoNotify":
                    case 205:
                        message.msgid = 205;
                        break;
                    }
                    if (object.campaign_list) {
                        if (!Array.isArray(object.campaign_list))
                            throw TypeError(".campaign.proto.CampaignInfoNotify.campaign_list: array expected");
                        message.campaign_list = [];
                        for (var i = 0; i < object.campaign_list.length; ++i)
                            message.campaign_list[i] = String(object.campaign_list[i]);
                    }
                    if (object.notifiable_campaign_list) {
                        if (!Array.isArray(object.notifiable_campaign_list))
                            throw TypeError(".campaign.proto.CampaignInfoNotify.notifiable_campaign_list: array expected");
                        message.notifiable_campaign_list = [];
                        for (var i = 0; i < object.notifiable_campaign_list.length; ++i) {
                            if (typeof object.notifiable_campaign_list[i] !== "object")
                                throw TypeError(".campaign.proto.CampaignInfoNotify.notifiable_campaign_list: object expected");
                            message.notifiable_campaign_list[i] = $root.campaign.proto.NotifiableCampaignInfo.fromObject(object.notifiable_campaign_list[i]);
                        }
                    }
                    return message;
                };
    
                /**
                 * Creates a plain object from a CampaignInfoNotify message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @static
                 * @param {campaign.proto.CampaignInfoNotify} message CampaignInfoNotify
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                CampaignInfoNotify.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.arrays || options.defaults) {
                        object.campaign_list = [];
                        object.notifiable_campaign_list = [];
                    }
                    if (options.defaults)
                        object.msgid = options.enums === String ? "eCampaignInfoNotify" : 205;
                    if (message.msgid != null && message.hasOwnProperty("msgid"))
                        object.msgid = options.enums === String ? $root.campaign.proto.EMSGID[message.msgid] : message.msgid;
                    if (message.campaign_list && message.campaign_list.length) {
                        object.campaign_list = [];
                        for (var j = 0; j < message.campaign_list.length; ++j)
                            object.campaign_list[j] = message.campaign_list[j];
                    }
                    if (message.notifiable_campaign_list && message.notifiable_campaign_list.length) {
                        object.notifiable_campaign_list = [];
                        for (var j = 0; j < message.notifiable_campaign_list.length; ++j)
                            object.notifiable_campaign_list[j] = $root.campaign.proto.NotifiableCampaignInfo.toObject(message.notifiable_campaign_list[j], options);
                    }
                    return object;
                };
    
                /**
                 * Converts this CampaignInfoNotify to JSON.
                 * @function toJSON
                 * @memberof campaign.proto.CampaignInfoNotify
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                CampaignInfoNotify.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                return CampaignInfoNotify;
            })();
    
            return proto;
        })();
    
        return campaign;
    })();

    return $root;
})(protobuf).campaign;
