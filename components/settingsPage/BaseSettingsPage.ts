import { _decorator, Button, Component, tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

/**
 * 按鈕介面2
 */
@ccclass('BaseSettingsPage')
export class BaseSettingsPage extends Component {

    protected fadeIn(): void {
        this.node.active = true;
        this.setButtonEnabled(false);

        tween()
            .target(this.node)
            .by(0.25, {
                position: new Vec3(0, 160, 0)
            })
            .call(() => {
                this.setButtonEnabled(true);
            })
            .start();
    }

    protected fadeOut(): void {
        this.setButtonEnabled(false);

        tween()
            .target(this.node)
            .by(0.25, { position: new Vec3(0, -160, 0) })
            .call(() => {
                this.node.active = false;
            })
            .start();
    }

    /**
     * 設定按鈕是否用
     * @param enabled 
     */
    protected setButtonEnabled(enabled: boolean) {
        this.node.children.forEach(element => {
            if (element.getComponent(Button)) {
                element.getComponent(Button).interactable = enabled;
            }
        });
    }
}
