(function(global,factory){typeof exports==="object"&&typeof module!=="undefined"?module.exports=factory():typeof define==="function"&&define.amd?define(factory):(global=global||self,global.morphdom=factory())})(this,function(){"use strict";var DOCUMENT_FRAGMENT_NODE=11;function morphAttrs(fromNode,toNode){var toNodeAttrs=toNode.attributes;var attr;var attrName;var attrNamespaceURI;var attrValue;var fromValue;if(toNode.nodeType===DOCUMENT_FRAGMENT_NODE||fromNode.nodeType===DOCUMENT_FRAGMENT_NODE){return}for(var i=toNodeAttrs.length-1;i>=0;i--){attr=toNodeAttrs[i];attrName=attr.name;attrNamespaceURI=attr.namespaceURI;attrValue=attr.value;if(attrNamespaceURI){attrName=attr.localName||attrName;fromValue=fromNode.getAttributeNS(attrNamespaceURI,attrName);if(fromValue!==attrValue){if(attr.prefix==="xmlns"){attrName=attr.name}fromNode.setAttributeNS(attrNamespaceURI,attrName,attrValue)}}else{fromValue=fromNode.getAttribute(attrName);if(fromValue!==attrValue){fromNode.setAttribute(attrName,attrValue)}}}var fromNodeAttrs=fromNode.attributes;for(var d=fromNodeAttrs.length-1;d>=0;d--){attr=fromNodeAttrs[d];attrName=attr.name;attrNamespaceURI=attr.namespaceURI;if(attrNamespaceURI){attrName=attr.localName||attrName;if(!toNode.hasAttributeNS(attrNamespaceURI,attrName)){fromNode.removeAttributeNS(attrNamespaceURI,attrName)}}else{if(!toNode.hasAttribute(attrName)){fromNode.removeAttribute(attrName)}}}}var range;var NS_XHTML="http://www.w3.org/1999/xhtml";var doc=typeof document==="undefined"?undefined:document;var HAS_TEMPLATE_SUPPORT=!!doc&&"content"in doc.createElement("template");var HAS_RANGE_SUPPORT=!!doc&&doc.createRange&&"createContextualFragment"in doc.createRange();function createFragmentFromTemplate(str){var template=doc.createElement("template");template.innerHTML=str;return template.content.childNodes[0]}function createFragmentFromRange(str){if(!range){range=doc.createRange();range.selectNode(doc.body)}var fragment=range.createContextualFragment(str);return fragment.childNodes[0]}function createFragmentFromWrap(str){var fragment=doc.createElement("body");fragment.innerHTML=str;return fragment.childNodes[0]}function toElement(str){str=str.trim();if(HAS_TEMPLATE_SUPPORT){return createFragmentFromTemplate(str)}else if(HAS_RANGE_SUPPORT){return createFragmentFromRange(str)}return createFragmentFromWrap(str)}function compareNodeNames(fromEl,toEl){var fromNodeName=fromEl.nodeName;var toNodeName=toEl.nodeName;var fromCodeStart,toCodeStart;if(fromNodeName===toNodeName){return true}fromCodeStart=fromNodeName.charCodeAt(0);toCodeStart=toNodeName.charCodeAt(0);if(fromCodeStart<=90&&toCodeStart>=97){return fromNodeName===toNodeName.toUpperCase()}else if(toCodeStart<=90&&fromCodeStart>=97){return toNodeName===fromNodeName.toUpperCase()}else{return false}}function createElementNS(name,namespaceURI){return!namespaceURI||namespaceURI===NS_XHTML?doc.createElement(name):doc.createElementNS(namespaceURI,name)}function moveChildren(fromEl,toEl){var curChild=fromEl.firstChild;while(curChild){var nextChild=curChild.nextSibling;toEl.appendChild(curChild);curChild=nextChild}return toEl}function syncBooleanAttrProp(fromEl,toEl,name){if(fromEl[name]!==toEl[name]){fromEl[name]=toEl[name];if(fromEl[name]){fromEl.setAttribute(name,"")}else{fromEl.removeAttribute(name)}}}var specialElHandlers={OPTION:function(fromEl,toEl){var parentNode=fromEl.parentNode;if(parentNode){var parentName=parentNode.nodeName.toUpperCase();if(parentName==="OPTGROUP"){parentNode=parentNode.parentNode;parentName=parentNode&&parentNode.nodeName.toUpperCase()}if(parentName==="SELECT"&&!parentNode.hasAttribute("multiple")){if(fromEl.hasAttribute("selected")&&!toEl.selected){fromEl.setAttribute("selected","selected");fromEl.removeAttribute("selected")}parentNode.selectedIndex=-1}}syncBooleanAttrProp(fromEl,toEl,"selected")},INPUT:function(fromEl,toEl){syncBooleanAttrProp(fromEl,toEl,"checked");syncBooleanAttrProp(fromEl,toEl,"disabled");if(fromEl.value!==toEl.value){fromEl.value=toEl.value}if(!toEl.hasAttribute("value")){fromEl.removeAttribute("value")}},TEXTAREA:function(fromEl,toEl){var newValue=toEl.value;if(fromEl.value!==newValue){fromEl.value=newValue}var firstChild=fromEl.firstChild;if(firstChild){var oldValue=firstChild.nodeValue;if(oldValue==newValue||!newValue&&oldValue==fromEl.placeholder){return}firstChild.nodeValue=newValue}},SELECT:function(fromEl,toEl){if(!toEl.hasAttribute("multiple")){var selectedIndex=-1;var i=0;var curChild=fromEl.firstChild;var optgroup;var nodeName;while(curChild){nodeName=curChild.nodeName&&curChild.nodeName.toUpperCase();if(nodeName==="OPTGROUP"){optgroup=curChild;curChild=optgroup.firstChild;if(!curChild){curChild=optgroup.nextSibling;optgroup=null}}else{if(nodeName==="OPTION"){if(curChild.hasAttribute("selected")){selectedIndex=i;break}i++}curChild=curChild.nextSibling;if(!curChild&&optgroup){curChild=optgroup.nextSibling;optgroup=null}}}fromEl.selectedIndex=selectedIndex}}};var ELEMENT_NODE=1;var DOCUMENT_FRAGMENT_NODE$1=11;var TEXT_NODE=3;var COMMENT_NODE=8;function noop(){}function defaultGetNodeKey(node){if(node){return node.getAttribute&&node.getAttribute("id")||node.id}}function morphdomFactory(morphAttrs){return function morphdom(fromNode,toNode,options){if(!options){options={}}if(typeof toNode==="string"){if(fromNode.nodeName==="#document"||fromNode.nodeName==="HTML"){var toNodeHtml=toNode;toNode=doc.createElement("html");toNode.innerHTML=toNodeHtml}else if(fromNode.nodeName==="BODY"){var toNodeBody=toNode;toNode=doc.createElement("html");toNode.innerHTML=toNodeBody;var bodyElement=toNode.querySelector("body");if(bodyElement){toNode=bodyElement}}else{toNode=toElement(toNode)}}else if(toNode.nodeType===DOCUMENT_FRAGMENT_NODE$1){toNode=toNode.firstElementChild}var getNodeKey=options.getNodeKey||defaultGetNodeKey;var onBeforeNodeAdded=options.onBeforeNodeAdded||noop;var onNodeAdded=options.onNodeAdded||noop;var onBeforeElUpdated=options.onBeforeElUpdated||noop;var onElUpdated=options.onElUpdated||noop;var onBeforeNodeDiscarded=options.onBeforeNodeDiscarded||noop;var onNodeDiscarded=options.onNodeDiscarded||noop;var onBeforeElChildrenUpdated=options.onBeforeElChildrenUpdated||noop;var skipFromChildren=options.skipFromChildren||noop;var addChild=options.addChild||function(parent,child){return parent.appendChild(child)};var childrenOnly=options.childrenOnly===true;var fromNodesLookup=Object.create(null);var keyedRemovalList=[];function addKeyedRemoval(key){keyedRemovalList.push(key)}function walkDiscardedChildNodes(node,skipKeyedNodes){if(node.nodeType===ELEMENT_NODE){var curChild=node.firstChild;while(curChild){var key=undefined;if(skipKeyedNodes&&(key=getNodeKey(curChild))){addKeyedRemoval(key)}else{onNodeDiscarded(curChild);if(curChild.firstChild){walkDiscardedChildNodes(curChild,skipKeyedNodes)}}curChild=curChild.nextSibling}}}function removeNode(node,parentNode,skipKeyedNodes){if(onBeforeNodeDiscarded(node)===false){return}if(parentNode){parentNode.removeChild(node)}onNodeDiscarded(node);walkDiscardedChildNodes(node,skipKeyedNodes)}function indexTree(node){if(node.nodeType===ELEMENT_NODE||node.nodeType===DOCUMENT_FRAGMENT_NODE$1){var curChild=node.firstChild;while(curChild){var key=getNodeKey(curChild);if(key){fromNodesLookup[key]=curChild}indexTree(curChild);curChild=curChild.nextSibling}}}indexTree(fromNode);function handleNodeAdded(el){onNodeAdded(el);var curChild=el.firstChild;while(curChild){var nextSibling=curChild.nextSibling;var key=getNodeKey(curChild);if(key){var unmatchedFromEl=fromNodesLookup[key];if(unmatchedFromEl&&compareNodeNames(curChild,unmatchedFromEl)){curChild.parentNode.replaceChild(unmatchedFromEl,curChild);morphEl(unmatchedFromEl,curChild)}else{handleNodeAdded(curChild)}}else{handleNodeAdded(curChild)}curChild=nextSibling}}function cleanupFromEl(fromEl,curFromNodeChild,curFromNodeKey){while(curFromNodeChild){var fromNextSibling=curFromNodeChild.nextSibling;if(curFromNodeKey=getNodeKey(curFromNodeChild)){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=fromNextSibling}}function morphEl(fromEl,toEl,childrenOnly){var toElKey=getNodeKey(toEl);if(toElKey){delete fromNodesLookup[toElKey]}if(!childrenOnly){var beforeUpdateResult=onBeforeElUpdated(fromEl,toEl);if(beforeUpdateResult===false){return}else if(beforeUpdateResult instanceof HTMLElement){fromEl=beforeUpdateResult;indexTree(fromEl)}morphAttrs(fromEl,toEl);onElUpdated(fromEl);if(onBeforeElChildrenUpdated(fromEl,toEl)===false){return}}if(fromEl.nodeName!=="TEXTAREA"){morphChildren(fromEl,toEl)}else{specialElHandlers.TEXTAREA(fromEl,toEl)}}function morphChildren(fromEl,toEl){var skipFrom=skipFromChildren(fromEl,toEl);var curToNodeChild=toEl.firstChild;var curFromNodeChild=fromEl.firstChild;var curToNodeKey;var curFromNodeKey;var fromNextSibling;var toNextSibling;var matchingFromEl;outer:while(curToNodeChild){toNextSibling=curToNodeChild.nextSibling;curToNodeKey=getNodeKey(curToNodeChild);while(!skipFrom&&curFromNodeChild){fromNextSibling=curFromNodeChild.nextSibling;if(curToNodeChild.isSameNode&&curToNodeChild.isSameNode(curFromNodeChild)){curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling;continue outer}curFromNodeKey=getNodeKey(curFromNodeChild);var curFromNodeType=curFromNodeChild.nodeType;var isCompatible=undefined;if(curFromNodeType===curToNodeChild.nodeType){if(curFromNodeType===ELEMENT_NODE){if(curToNodeKey){if(curToNodeKey!==curFromNodeKey){if(matchingFromEl=fromNodesLookup[curToNodeKey]){if(fromNextSibling===matchingFromEl){isCompatible=false}else{fromEl.insertBefore(matchingFromEl,curFromNodeChild);if(curFromNodeKey){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=matchingFromEl;curFromNodeKey=getNodeKey(curFromNodeChild)}}else{isCompatible=false}}}else if(curFromNodeKey){isCompatible=false}isCompatible=isCompatible!==false&&compareNodeNames(curFromNodeChild,curToNodeChild);if(isCompatible){morphEl(curFromNodeChild,curToNodeChild)}}else if(curFromNodeType===TEXT_NODE||curFromNodeType==COMMENT_NODE){isCompatible=true;if(curFromNodeChild.nodeValue!==curToNodeChild.nodeValue){curFromNodeChild.nodeValue=curToNodeChild.nodeValue}}}if(isCompatible){curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling;continue outer}if(curFromNodeKey){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=fromNextSibling}if(curToNodeKey&&(matchingFromEl=fromNodesLookup[curToNodeKey])&&compareNodeNames(matchingFromEl,curToNodeChild)){if(!skipFrom){addChild(fromEl,matchingFromEl)}morphEl(matchingFromEl,curToNodeChild)}else{var onBeforeNodeAddedResult=onBeforeNodeAdded(curToNodeChild);if(onBeforeNodeAddedResult!==false){if(onBeforeNodeAddedResult){curToNodeChild=onBeforeNodeAddedResult}if(curToNodeChild.actualize){curToNodeChild=curToNodeChild.actualize(fromEl.ownerDocument||doc)}addChild(fromEl,curToNodeChild);handleNodeAdded(curToNodeChild)}}curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling}cleanupFromEl(fromEl,curFromNodeChild,curFromNodeKey);var specialElHandler=specialElHandlers[fromEl.nodeName];if(specialElHandler){specialElHandler(fromEl,toEl)}}var morphedNode=fromNode;var morphedNodeType=morphedNode.nodeType;var toNodeType=toNode.nodeType;if(!childrenOnly){if(morphedNodeType===ELEMENT_NODE){if(toNodeType===ELEMENT_NODE){if(!compareNodeNames(fromNode,toNode)){onNodeDiscarded(fromNode);morphedNode=moveChildren(fromNode,createElementNS(toNode.nodeName,toNode.namespaceURI))}}else{morphedNode=toNode}}else if(morphedNodeType===TEXT_NODE||morphedNodeType===COMMENT_NODE){if(toNodeType===morphedNodeType){if(morphedNode.nodeValue!==toNode.nodeValue){morphedNode.nodeValue=toNode.nodeValue}return morphedNode}else{morphedNode=toNode}}}if(morphedNode===toNode){onNodeDiscarded(fromNode)}else{if(toNode.isSameNode&&toNode.isSameNode(morphedNode)){return}morphEl(morphedNode,toNode,childrenOnly);if(keyedRemovalList){for(var i=0,len=keyedRemovalList.length;i<len;i++){var elToRemove=fromNodesLookup[keyedRemovalList[i]];if(elToRemove){removeNode(elToRemove,elToRemove.parentNode,false)}}}}if(!childrenOnly&&morphedNode!==fromNode&&fromNode.parentNode){if(morphedNode.actualize){morphedNode=morphedNode.actualize(fromNode.ownerDocument||doc)}fromNode.parentNode.replaceChild(morphedNode,fromNode)}return morphedNode}}var morphdom=morphdomFactory(morphAttrs);return morphdom});
/* Thai Therapist Jobs — demo runtime.
   Renders the prototype pages (x-dc templates + Component logic) as a normal static website. */
(function () {
  'use strict';
  var st = document.createElement('style');
  st.textContent = 'x-dc{display:none !important}';
  (document.head || document.documentElement).appendChild(st);

  var VOID = { area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, source: 1, track: 1, wbr: 1 };
  var RAW = { style: 1, script: 1 };
  var EVT = { onclick: 'click', onchange: 'change', onsubmit: 'submit', onblur: 'focusout', oninput: 'input', onkeydown: 'keydown', ondragover: 'dragover', ondrop: 'drop', ondragleave: 'dragleave', onfocus: 'focusin' };
  var HOLE1 = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  var HOLES = /\{\{\s*([^}]+?)\s*\}\}/g;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function get(scope, path) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var p = path.split('.'), v = scope[p[0]];
    for (var i = 1; i < p.length; i++) { if (v == null) return undefined; v = v[p[i]]; }
    return v;
  }
  function interp(text, scope) {
    return text.replace(HOLES, function (m, path) { var v = get(scope, path); return v == null || v === false ? '' : (v === true ? 'true' : String(v)); });
  }

  function Renderer(tpl, comp) { this.tpl = tpl; this.comp = comp; this.h = {}; this.n = 0; }
  Renderer.prototype.render = function () {
    this.h = {}; this.n = 0;
    var vals = this.comp.renderVals();
    var out = [];
    this.nodes(this.tpl.childNodes, vals, out);
    return out.join('');
  };
  Renderer.prototype.nodes = function (list, scope, out) {
    for (var i = 0; i < list.length; i++) this.node(list[i], scope, out);
  };
  Renderer.prototype.node = function (n, scope, out) {
    if (n.nodeType === 3) { out.push(esc(interp(n.nodeValue, scope))); return; }
    if (n.nodeType !== 1) return;
    var tag = n.localName;
    if (tag === 'template' && n.getAttribute('data-sc')) {
      var kind = n.getAttribute('data-sc'), m = HOLE1.exec(n.getAttribute(kind === 'if' ? 'value' : 'list') || '');
      var v = m ? get(scope, m[1]) : undefined;
      if (kind === 'if') { if (v) this.nodes(n.content.childNodes, scope, out); return; }
      if (Array.isArray(v)) {
        var as = n.getAttribute('as');
        for (var k = 0; k < v.length; k++) { var s2 = Object.create(scope); s2[as] = v[k]; this.nodes(n.content.childNodes, s2, out); }
      }
      return;
    }
    var attrs = '', handlers = null, textareaVal = null;
    for (var a = 0; a < n.attributes.length; a++) {
      var at = n.attributes[a], name = at.name, lname = name.toLowerCase(), raw = at.value;
      if (lname.indexOf('hint-placeholder') === 0 || lname === 'data-route') continue;
      if (EVT[lname]) {
        var hm = HOLE1.exec(raw), fn = hm ? get(scope, hm[1]) : null;
        if (typeof fn === 'function') {
          var type = EVT[lname];
          if (type === 'change' && (tag === 'textarea' || (tag === 'input' && !/^(checkbox|radio|file)$/i.test(n.getAttribute('type') || '')))) type = 'input';
          (handlers = handlers || {})[type] = fn;
        }
        continue;
      }
      var one = HOLE1.exec(raw), val;
      if (one) {
        val = get(scope, one[1]);
        if (val === true) val = (lname.indexOf('aria-') === 0 || lname.indexOf('data-') === 0) ? 'true' : '';
        else if (val === false || val == null) { if (lname.indexOf('aria-') === 0) val = 'false'; else continue; }
      } else val = interp(raw, scope);
      if (tag === 'textarea' && lname === 'value') { textareaVal = val; continue; }
      attrs += ' ' + name + '="' + esc(val) + '"';
    }
    if (handlers) { var id = 'h' + (this.n++); this.h[id] = handlers; attrs += ' data-h="' + id + '"'; }
    out.push('<' + tag + attrs + '>');
    if (VOID[tag]) return;
    if (tag === 'textarea') out.push(esc(textareaVal || ''));
    else if (RAW[tag]) out.push(n.textContent);
    else this.nodes((tag === 'template' ? n.content : n).childNodes, scope, out);
    out.push('</' + tag + '>');
  };

  function boot(raw) {
    var xm = /<x-dc>([\s\S]*)<\/x-dc>/.exec(raw);
    var sm = /<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/.exec(raw);
    if (!xm || !sm) return;
    var body = xm[1], helm = /<helmet>([\s\S]*?)<\/helmet>/.exec(body);
    if (helm) { body = body.replace(helm[0], ''); var hd = document.createElement('div'); hd.innerHTML = helm[1]; while (hd.firstChild) document.head.appendChild(hd.firstChild); }
    body = body.replace(/<sc-(if|for)\b/g, '<template data-sc="$1"').replace(/<\/sc-(if|for)>/g, '</template>');
    var t = document.createElement('template'); t.innerHTML = body;

    var root = document.createElement('div'); root.id = 'tt-app';
    var xdc = document.querySelector('x-dc'); if (xdc) xdc.parentNode.removeChild(xdc);
    document.body.insertBefore(root, document.body.firstChild);

    var queued = false, R;
    function DCLogic(props) { this.props = props || {}; this.state = {}; }
    DCLogic.prototype.setState = function (u) {
      var p = typeof u === 'function' ? u(this.state) : u;
      this.state = Object.assign({}, this.state, p);
      if (!queued) { queued = true; Promise.resolve().then(paint); }
    };
    DCLogic.prototype.forceUpdate = function () { if (!queued) { queued = true; Promise.resolve().then(paint); } };
    var Component = new Function('DCLogic', sm[1] + ';return Component')(DCLogic);
    var comp = new Component({});
    R = new Renderer(t.content, comp);
    function paint() {
      queued = false;
      var html = R.render().replace(/ data-tt-src=/g, " src=");
      var next = document.createElement('div'); next.id = 'tt-app'; next.innerHTML = html;
      morphdom(root, next, { childrenOnly: true });
    }
    paint();
    if (location.hash && location.hash.length > 1) { setTimeout(function () { var t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t && t.scrollIntoView) t.scrollIntoView(); }, 60); }

    ['click', 'input', 'change', 'submit', 'focusout', 'focusin', 'keydown', 'dragover', 'drop', 'dragleave'].forEach(function (type) {
      root.addEventListener(type, function (ev) {
        var el = ev.target, stopped = false, sp = ev.stopPropagation;
        ev.stopPropagation = function () { stopped = true; sp.call(ev); };
        while (el && el !== root && !stopped) {
          if (el.nodeType === 1 && el.hasAttribute('data-h')) {
            var hs = R.h[el.getAttribute('data-h')];
            if (hs && hs[type]) { var o = ev.currentTarget; try { hs[type].call(null, ev); } catch (e) { console.error(e); } }
          }
          el = el.parentNode;
        }
      });
    });
  }
  window.__ttBoot = boot;
  window.__ttSite = true;

  function demoBar() {
    var b = document.createElement('div');
    b.setAttribute('role', 'note');
    b.style.cssText = 'position:fixed;' + (/\/Admin/.test(location.pathname) ? 'right:12px' : 'left:12px') + ';bottom:12px;z-index:9999;display:flex;align-items:center;gap:8px;padding:6px 8px 6px 12px;border-radius:999px;background:rgba(11,45,91,0.92);color:#fff;font:600 12.5px Inter,"Noto Sans Thai",system-ui,sans-serif;box-shadow:0 6px 18px rgba(15,23,42,.25)';
    b.innerHTML = '<span>เว็บทดลอง · Demo</span><button type="button" style="border:0;border-radius:999px;padding:4px 10px;background:#14BBA6;color:#fff;font:inherit;cursor:pointer" title="ล้างข้อมูลที่กรอกในเบราว์เซอร์นี้">รีเซ็ต</button><button type="button" aria-label="ซ่อน" style="border:0;background:transparent;color:#cbd5e1;font:inherit;cursor:pointer">✕</button>';
    var bs = b.querySelectorAll('button');
    bs[0].onclick = function () { if (confirm('ล้างข้อมูลทดลองทั้งหมดในเบราว์เซอร์นี้?')) { try { localStorage.removeItem('mt-proto-v1'); } catch (e) {} location.href = 'Main.dc.html'; } };
    bs[1].onclick = function () { b.remove(); };
    document.body.appendChild(b);
  }

  if (typeof window !== 'undefined' && !window.__ttNoAuto) {
    document.addEventListener('DOMContentLoaded', function () {
      fetch(location.pathname === '/' ? '/Main.dc.html' : location.href, { cache: 'no-cache' })
        .then(function (r) { return r.text(); })
        .then(function (raw) { boot(raw); demoBar(); })
        .catch(function (e) { console.error(e); });
    });
  }
})();
