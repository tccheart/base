import { Vec2 } from "cc";


export type FSInfo = {
    /**已玩次數 */
    play_times: number,
    /**總次數 */
    total_times: number,
}

/**
 * 大獎類型
 */
export enum BigWinType {
    big = 0,
    mega = 1,
    super = 2,
    ultra = 3,
    ultimate = 4,
    non = 5
};


/**場景類型 */
export enum SceneID {
    /**一般遊戲 */
    BS = 'BS',
    /**免費遊戲 */
    FS = 'FS',
    /**購買免費遊戲 */
    BFS = 'BFS',
    /**全部 */
    All = 'All'
}

/**
 * Spin按鈕狀態
 */
export enum SpinButtonState {
    Idle = 0,
    Start,
    Win,
    Auto,
    Disabled
}

export enum playAction {
    NormalNAutoNSpeed = 0,
    NormalNAutoSpeed = 1,
    NormalAutoNSpeed = 2,
    NormalAutoSpeed = 3,
    LuckyStrick100 = 4,
    LuckyStrick80 = 5,
    LuckyStrick60 = 6,
}

export enum FeatureBuyType {
    LuckyStrick100 = 0,
    LuckyStrick80 = 1,
    LuckyStrick60 = 2,
}

export enum ScrollEventType {
    SCROLL_TO_TOP = 0,
    SCROLL_TO_BOTTOM = 1,
    SCROLL_TO_LEFT = 2,
    SCROLL_TO_RIGHT = 3,
    SCROLLING = 4,
    BOUNCE_TOP = 5,
    BOUNCE_BOTTOM = 6,
    BOUNCE_LEFT = 7,
    BOUNCE_RIGHT = 8,
    SCROLL_ENDED = 9,
    TOUCH_UP = 10,
    AUTOSCROLL_ENDED_WITH_THRESHOLD = 11,
    SCROLL_BEGAN = 12
}

/**
 * 輪帶資料結構
 */
export class StripTable {
    /**場景ID */
    _id: SceneID;

    /**各軸輪帶資料 */
    _strips: number[][] = [];

    /**各軸輪帶長度 */
    _strips_length: number[] = [];

    constructor(id: SceneID) {
        this._id = id;
    }
    public setStrips(strips: number[][]) {
        this._strips = strips;
        this._strips_length = [];
        for (let i = 0; i < this._strips.length; i++) {
            this._strips_length.push(this._strips[i].length);
        }
    }
}

/**
 * 遊戲說明結構
 */
export type HelpTextData = {
    lineText: string,
    fontName: string,
    fontSize: number,
    color: string,
    position: Vec2,
    Anchor: Vec2,
    page: number
}


export type HostInfo = {
    access_token: string,//"eyJpdiI6Im9...""
    banking_url: string,
    bill_currency: any,//空
    eventDrawInfo: any,//空
    eventInfo: any,//[]
    fullscr: string,//"1"
    game_enable: boolean,
    game_id: string,//"S5G-H5-99969"
    game_type: string,//"SLOT"
    game_version: { br: string, build: number, major: number, rev: number }//{major: 46, rev: 118, build: 1532, br: 'main'}
    history_enable: boolean,//true
    history_url: string,//""
    host_id: string,//"89228c3fdf4072d8a554dc212a18207d"
    host_image: any,//{}
    host_name: string,//"1ky"
    host_resource: number[],//[0, 0, 0, 0, 0]
    lang: string,//"sch"
    lang_code: string,//"zh-CN"
    loading_logo_enable: number,//0
    lobby_turntable: string,//"0"
    logo: string,//""
    min_rev: number,//0
    reel_spin: number,//0
    return_type: number,//2
    server_info: any,//{slot:'wss://uat-gs.5gg.dev:2052'}
    site_name: string,//"1ky"
    subgame_id: string,//"0"
    type_id: string,//"CC"
    windows_resize: number,//0
    windows_rotation: number,//0
}

export enum CreditMode {
    Cent = 0,
    Dollar = 1,
    Credit = 2
};
export enum DigitMode {
    DOT = 0,
    COMMA = 1
};
export enum EVENTTYPE {
    COMMON = 0,
    REEL = 1,
    UI = 2,
    STATE = 3,
    ACTIONS = 4,
    OTHER = 5
};

/**
 * 場景
 */
export enum SCENE_ID {
    BASE = 0,
    FEATURE0 = 1
};

/**
 * 自動轉狀態
 */
export enum AUTOPLAYMODE {
    /**禁用 */
    AUTOPLAY_DISABLE = 0,
    /**連續轉 */
    AUTOPLAY_ALWAYS = 1,
    /**直到免費轉 */
    AUTOPLAY_TILLBONUS = 2,
    /**轉N次 */
    AUTOPLAY_Num = 3,
};

export enum PAYTYPE {
    K_xFORTEST = -1,
    K_xBET_NORMAL = 0,
    K_xTOTALBET = 1,
    K_xTOTALBET_BONUSTIMES = 2,
    K_xTOTALBETxRANDOM = 3
};

export enum TurboMode {
    Normal = 0,
    Speed = 1,
    Turbo = 2
};

export enum LoadingLogoEnableEnum {
    loading_bg_customer = 0,
    loading_bg_5g = 1,
    loading_bg_5g_tw = 2
};

export enum LogoEnum {
    _5gLabel = 0,
    _5G_Mark = 1
};

/**
 * 擴散動畫物件
 */
export class SpreadObject {
    public pos: number = 0;
    public direct: string;
    constructor(pos: number, direct: string) {
        this.pos = pos;
        this.direct = direct;
    }
}

/**
 * 欄列物件
 */
export type Grid = {
    col: number,
    row: number
}