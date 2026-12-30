import type { proto } from '../../WAProto/index.js'
import type { BinaryNode } from '../WABinary/index.js'
// Add business metadata only to interactive messages, never to ordinary media.
export function nativeFlowNodes(jid: string, message: proto.IMessage, nodes: BinaryNode[] = []) {
    const content = message?.viewOnceMessage?.message ?? message;
    const card = content.interactiveMessage
    const buttons = card?.nativeFlowMessage?.buttons
    if (!buttons?.length || nodes.some(node => node.tag === 'biz')) return nodes

    const group = jid.endsWith('@g.us')
    const privateV7 = (jid.endsWith('@lid') || jid.endsWith('@s.whatsapp.net')) &&
        message.viewOnceMessage && card?.header?.imageMessage &&
        buttons.length === 1 && buttons[0]?.name === 'single_select'
    if (!group && !privateV7) return nodes

    const children: BinaryNode[] = []
    if (privateV7) {
        children.push({
            tag: 'engagement',
            attrs: { customer_service_state: 'open', conversation_state: 'open' }
        })
    }
    children.push({
        tag: 'interactive', attrs: { type: 'native_flow', v: '1' },
        content: [{ tag: 'native_flow', attrs: { v: '9', name: 'mixed' } }]
    })
    return [...nodes, { tag: 'biz', attrs: {}, content: children }]
}
