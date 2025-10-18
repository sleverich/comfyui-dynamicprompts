import { app } from "../../scripts/app.js";
import { api } from "../../scripts/api.js";

function request_wildcard_refresh() {
    const body = new FormData();
    api.fetchApi("/dynamicprompts_wildcard_refresh", { method: "POST", body, });
}

app.registerExtension({
    name: "dynamicprompts.dynamicprompts",
    async setup() {
        function messageHandler(event) { alert(event.detail.message); }
        app.api.addEventListener("dynamicprompts.dynamicprompts.textmessage", messageHandler);
    },
    async beforeRegisterNodeDef(nodeType, nodeData, app) {
        if (nodeType?.comfyClass=="DPRandomGenerator") {
            const original_getExtraMenuOptions = nodeType.prototype.getExtraMenuOptions;
            nodeType.prototype.getExtraMenuOptions = function(_, options) {
                original_getExtraMenuOptions?.apply(this, arguments);
                options.push({
                    content: "Refresh Wildcards",
                    callback: async () => {
                        request_wildcard_refresh()
                    }
                })
            }
        }
    }
})