import { _decorator, Component } from 'cc';
import { APIManager } from '../../script/utils/APIManager';
const { ccclass, property } = _decorator;

@ccclass('LogoLoading')
export class LogoLoading extends Component {

    onLoad() {
        this.node.getChildByName("TxtSpine").active = APIManager.getInstance().getLoadingLogoEnabled() === false;
        this.node.getChildByName("LogoSpine").active = APIManager.getInstance().getLoadingLogoEnabled() === true;
    }

    start() {

    }

    update(deltaTime: number) {

    }
}

