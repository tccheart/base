declare global {
 // DO NOT EDIT! This is a generated file. Edit the JSDoc in src/*.js instead and run 'npm run types'.

/** Namespace campaign. */
export namespace campaign {

    /** Namespace proto. */
    namespace proto {

        /** EMSGID enum. */
        enum EMSGID {
            eCampaignEventCall = 117,
            eCampaignEventRecall = 118,
            eCampaignInfo = 204,
            eCampaignInfoNotify = 205
        }

        /** Properties of a CampaignEventRecall. */
        interface ICampaignEventRecall {

            /** CampaignEventRecall msgid */
            msgid: campaign.proto.EMSGID;

            /** CampaignEventRecall campaign_id */
            campaign_id?: (string[]|null);

            /** CampaignEventRecall campaign_type */
            campaign_type?: (number[]|null);

            /** CampaignEventRecall campaign_status */
            campaign_status?: (number[]|null);

            /** CampaignEventRecall remaining_count */
            remaining_count?: (number|null);
        }

        /** Represents a CampaignEventRecall. */
        class CampaignEventRecall implements ICampaignEventRecall {

            /**
             * Constructs a new CampaignEventRecall.
             * @param [properties] Properties to set
             */
            constructor(properties?: campaign.proto.ICampaignEventRecall);

            /** CampaignEventRecall msgid. */
            public msgid: campaign.proto.EMSGID;

            /** CampaignEventRecall campaign_id. */
            public campaign_id: string[];

            /** CampaignEventRecall campaign_type. */
            public campaign_type: number[];

            /** CampaignEventRecall campaign_status. */
            public campaign_status: number[];

            /** CampaignEventRecall remaining_count. */
            public remaining_count: number;

            /**
             * Creates a new CampaignEventRecall instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CampaignEventRecall instance
             */
            public static create(properties?: campaign.proto.ICampaignEventRecall): campaign.proto.CampaignEventRecall;

            /**
             * Encodes the specified CampaignEventRecall message. Does not implicitly {@link campaign.proto.CampaignEventRecall.verify|verify} messages.
             * @param message CampaignEventRecall message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: campaign.proto.ICampaignEventRecall, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CampaignEventRecall message, length delimited. Does not implicitly {@link campaign.proto.CampaignEventRecall.verify|verify} messages.
             * @param message CampaignEventRecall message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: campaign.proto.ICampaignEventRecall, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CampaignEventRecall message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CampaignEventRecall
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): campaign.proto.CampaignEventRecall;

            /**
             * Decodes a CampaignEventRecall message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CampaignEventRecall
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): campaign.proto.CampaignEventRecall;

            /**
             * Verifies a CampaignEventRecall message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CampaignEventRecall message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CampaignEventRecall
             */
            public static fromObject(object: { [k: string]: any }): campaign.proto.CampaignEventRecall;

            /**
             * Creates a plain object from a CampaignEventRecall message. Also converts values to other types if specified.
             * @param message CampaignEventRecall
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: campaign.proto.CampaignEventRecall, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CampaignEventRecall to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };
        }

        /** Properties of a NotifiableCampaignInfo. */
        interface INotifiableCampaignInfo {

            /** NotifiableCampaignInfo campaign_id */
            campaign_id: string;

            /** NotifiableCampaignInfo redirect_game_id */
            redirect_game_id?: (string|null);
        }

        /** Represents a NotifiableCampaignInfo. */
        class NotifiableCampaignInfo implements INotifiableCampaignInfo {

            /**
             * Constructs a new NotifiableCampaignInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: campaign.proto.INotifiableCampaignInfo);

            /** NotifiableCampaignInfo campaign_id. */
            public campaign_id: string;

            /** NotifiableCampaignInfo redirect_game_id. */
            public redirect_game_id: string;

            /**
             * Creates a new NotifiableCampaignInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns NotifiableCampaignInfo instance
             */
            public static create(properties?: campaign.proto.INotifiableCampaignInfo): campaign.proto.NotifiableCampaignInfo;

            /**
             * Encodes the specified NotifiableCampaignInfo message. Does not implicitly {@link campaign.proto.NotifiableCampaignInfo.verify|verify} messages.
             * @param message NotifiableCampaignInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: campaign.proto.INotifiableCampaignInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified NotifiableCampaignInfo message, length delimited. Does not implicitly {@link campaign.proto.NotifiableCampaignInfo.verify|verify} messages.
             * @param message NotifiableCampaignInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: campaign.proto.INotifiableCampaignInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a NotifiableCampaignInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns NotifiableCampaignInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): campaign.proto.NotifiableCampaignInfo;

            /**
             * Decodes a NotifiableCampaignInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns NotifiableCampaignInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): campaign.proto.NotifiableCampaignInfo;

            /**
             * Verifies a NotifiableCampaignInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a NotifiableCampaignInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns NotifiableCampaignInfo
             */
            public static fromObject(object: { [k: string]: any }): campaign.proto.NotifiableCampaignInfo;

            /**
             * Creates a plain object from a NotifiableCampaignInfo message. Also converts values to other types if specified.
             * @param message NotifiableCampaignInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: campaign.proto.NotifiableCampaignInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this NotifiableCampaignInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };
        }

        /** Properties of a CampaignInfoNotify. */
        interface ICampaignInfoNotify {

            /** CampaignInfoNotify msgid */
            msgid: campaign.proto.EMSGID;

            /** CampaignInfoNotify campaign_list */
            campaign_list?: (string[]|null);

            /** CampaignInfoNotify notifiable_campaign_list */
            notifiable_campaign_list?: (campaign.proto.INotifiableCampaignInfo[]|null);
        }

        /** Represents a CampaignInfoNotify. */
        class CampaignInfoNotify implements ICampaignInfoNotify {

            /**
             * Constructs a new CampaignInfoNotify.
             * @param [properties] Properties to set
             */
            constructor(properties?: campaign.proto.ICampaignInfoNotify);

            /** CampaignInfoNotify msgid. */
            public msgid: campaign.proto.EMSGID;

            /** CampaignInfoNotify campaign_list. */
            public campaign_list: string[];

            /** CampaignInfoNotify notifiable_campaign_list. */
            public notifiable_campaign_list: campaign.proto.INotifiableCampaignInfo[];

            /**
             * Creates a new CampaignInfoNotify instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CampaignInfoNotify instance
             */
            public static create(properties?: campaign.proto.ICampaignInfoNotify): campaign.proto.CampaignInfoNotify;

            /**
             * Encodes the specified CampaignInfoNotify message. Does not implicitly {@link campaign.proto.CampaignInfoNotify.verify|verify} messages.
             * @param message CampaignInfoNotify message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: campaign.proto.ICampaignInfoNotify, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CampaignInfoNotify message, length delimited. Does not implicitly {@link campaign.proto.CampaignInfoNotify.verify|verify} messages.
             * @param message CampaignInfoNotify message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: campaign.proto.ICampaignInfoNotify, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CampaignInfoNotify message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CampaignInfoNotify
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): campaign.proto.CampaignInfoNotify;

            /**
             * Decodes a CampaignInfoNotify message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CampaignInfoNotify
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): campaign.proto.CampaignInfoNotify;

            /**
             * Verifies a CampaignInfoNotify message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CampaignInfoNotify message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CampaignInfoNotify
             */
            public static fromObject(object: { [k: string]: any }): campaign.proto.CampaignInfoNotify;

            /**
             * Creates a plain object from a CampaignInfoNotify message. Also converts values to other types if specified.
             * @param message CampaignInfoNotify
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: campaign.proto.CampaignInfoNotify, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CampaignInfoNotify to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };
        }
    }
}
 
} 
 export {}