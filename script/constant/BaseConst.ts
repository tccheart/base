export class BaseConst {
    /**後端最大盤面欄數 */
    public static MAP_MAX_COLUMN = 8;

    /**五層大獎倍數 */
    public static FIVE_LEVEL_WIN_MULTIPLE: number[] = [15, 30, 50, 100, 200];

    /**五層大獎表演定義 */
    public static NEW_SCORING_WIN = {
        FPS: 50,
        DelaTime: 0.025,
        Range: [15, 30, 50, 100, 200],
        Time: [4, 4, 7, 4, 4, 3]
    };

    /**自動轉次數選項 */
    public static AUTO_OPTIONS: number[] = [10, 30, 50, 80, 1000];

    /**自動轉間隔秒數(未中獎) */
    public static DEF_AUTOPLAY_IDLE_TIME: number = 0.3;

    /**自動轉間隔秒數(中獎) */
    public static DEF_AUTOPLAY_IDLE_TIME_WIN: number = 1;
}
