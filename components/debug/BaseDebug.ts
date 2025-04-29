import { _decorator, Button, Component, EditBox, instantiate, Label, Node, Prefab, UITransform } from 'cc';
import { BaseDataManager } from 'db://assets/base/script/main/BaseDataManager';
import { SocketManager } from 'db://assets/base/script/socket/SocketManager';
import { TurboMode } from 'db://assets/base/script/types/BaseType';
const { ccclass, property } = _decorator;

@ccclass('BaseDebug')
export class BaseDebug extends Component {

    @property(Prefab)
    public btnPrefab: Prefab = null;
    @property(Prefab)
    public editBoxPrefab: Prefab = null;

    private panel: Node;
    private layout: Node;

    private debugBtn: Button;

    public static resultMsg = null;

    onLoad() {
        this.debugBtn = this.node.getChildByName("debugBtn").getComponent(Button);
        this.node.getChildByPath("debugBtn/Label").getComponent(Label).string = BaseDataManager.getInstance().getData<GameData>().version;
        this.debugBtn.node.on(Button.EventType.CLICK, () => {
            this.setPanelVisible(!this.panel.active);
        });
        this.panel = this.node.getChildByPath("debugPanel");
        this.layout = this.node.getChildByPath("debugPanel/layout");
        this.setPanelVisible(false);

        //共用密技----------------------------------------------------------
        this.registerDebugBtn("斷線", () => {
            this.scheduleOnce(() => {
                SocketManager.getInstance().disconnect();
            }, 10);
        })

        this.registerDebugBtn("極速模式", () => {
            BaseDataManager.getInstance().getTurboMode = () => { return TurboMode.Turbo }
        })

        this.registerEditBox("貼上及時結果", (str) => {
            try {
                BaseDebug.resultMsg = this.convertJsonStrToMessage(str);
            }
            catch (e) {
                console.error(e);
            }
        })
    }

    protected convertJsonStrToMessage(jsonStr) {
        return this.covertJsonToMessage(JSON.parse(jsonStr));
    }

    protected covertJsonToMessage(json) {
        json.status_code = s5g.game.proto.Status.Code.kSuccess;
        if (json.player_cent) {
            json.player_cent = parseInt(json.player_cent.low) || parseInt(json.player_cent);
        }
        if (json.result.credit) {
            json.result.credit = parseInt(json.result.credit.low) || parseInt(json.result.credit);
        }
        return json;
    }

    protected registerDebugBtn(name: string, callback: () => void) {
        var btn = instantiate(this.btnPrefab);
        btn.getComponentInChildren(Label).string = name;
        btn.getComponentInChildren(Label).fontSize = 30;
        btn.getComponentInChildren(Label).node.getComponent(UITransform).setContentSize(130, 50);
        btn.getComponent(UITransform).setContentSize(130, 50);
        btn.on(Button.EventType.CLICK, () => {
            this.setPanelVisible(false);
            callback();
        });
        this.layout.addChild(btn);
    }

    protected registerEditBox(name: string, callback: (v) => void) {
        var box = instantiate(this.editBoxPrefab).getComponent(EditBox);
        this.layout.addChild(box.node);
        box.placeholder = name;
        box.maxLength = 10000;
        box.placeholderLabel.fontSize = 30;
        box.node.getComponent(UITransform).setContentSize(200, 50);
        box.node.on(EditBox.EventType.EDITING_DID_ENDED, () => {
            this.setPanelVisible(false);
            callback(box.string);
        });
    }

    private setPanelVisible(v): void {
        this.panel.active = v;
    }
}


