import { AudioSource, Node, tween } from "cc";
import { logger } from "../utils/Utils";

/**
 * 遊戲音樂音效管理
 */
export class AudioManager {
    private static instance: AudioManager;
    public static getInstance(): AudioManager {
        if (!AudioManager.instance) {
            AudioManager.instance = new AudioManager();
        }
        return AudioManager.instance;
    }

    /**所有音樂音效檔 */
    private soundMap: Map<string, AudioSource> = new Map();

    /**裝載所有音樂音效的節點 */
    private audioNode: Node;

    /**靜音模式 */
    private isMute: boolean = false;
    /**系統音量 */
    private systemVolume: number = 1;

    /**
     * 設定音樂音效節點
     * @param audioNode 
     */
    public initialize(audioNode: Node): void {
        this.audioNode = audioNode;
    }
    /**
     * 註冊
     * @param key 
     * @param clip 
     */
    public register(key: string, path: string): void {
        let source = this.audioNode.getChildByPath(path).getComponent(AudioSource);
        if (this.soundMap.has(key)) {
            logger(`AudioManager已經有對應的key = ${key}`);
        }
        this.soundMap.set(key, source);
    }

    /**
     * 播放
     * @param key 
     * @param duration 花幾秒音量到1
     */
    public play(key: string, duration?: number): void {
        let source = this.soundMap.get(key);
        if (source) {
            source.play();

            if (duration) {
                source.volume = 0;
                tween(source).to(duration, { volume: 1 * this.systemVolume }).start();
            }
            else {
                source.volume = 1 * this.systemVolume;
            }
        }
        else {
            logger(`AudioManager找不到對應的key = ${key}`);
        }
    }

    /**
     * 停止
     * @param key 
     * @param duration 花幾秒音樂到0
     */
    public stop(key: string, duration?: number): void {
        let source = this.soundMap.get(key);
        if (source) {
            //時間停
            if (duration) {
                tween(source)
                    .to(duration, { volume: 0 * this.systemVolume })
                    .call(() => { source.stop() })
                    .start();
            }
            //直接停
            else {
                source.stop();
            }
        }
        else {
            logger(`AudioManager找不到對應的key = ${key}`);
        }
    }

    /**
     * 靜音設定
     * @param mute 
     */
    public setMute(mute: boolean): void {
        this.isMute = mute;
        this.systemVolume = mute ? 0 : 1;
        this.soundMap.forEach((value, key) => {
            value.volume = this.systemVolume;
        });
    }

    public getIsMute(): boolean {
        return this.isMute;
    }


    public isPlaying(key: string): boolean {
        let source = this.soundMap.get(key);
        if (source) {
            return source.playing;
        }
        else {
            logger(`AudioManager找不到對應的key = ${key}`);
        }
        return false;
    }

    public edit(key: string, volume?: number): void {
        let source = this.soundMap.get(key);
        if (source) {
            source.volume = volume;
        }
        else {
            logger(`AudioManager找不到對應的key = ${key}`);
        }
    }
}