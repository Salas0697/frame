!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?t(exports):"function"==typeof define&&define.amd?define("exifr",["exports"],t):t((e="undefined"!=typeof globalThis?globalThis:e||self).exifr={})}(this,(function(e){"use strict";function t(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}var i="undefined"!=typeof self?self:global;const s="undefined"!=typeof navigator,n=s&&"undefined"==typeof HTMLImageElement,r=!("undefined"==typeof global||"undefined"==typeof process||!process.versions||!process.versions.node),a=i.Buffer,o=i.BigInt,h=!!a,l=e=>u(e)?void 0:e,f=e=>void 0!==e;function u(e){return void 0===e||(e instanceof Map?0===e.size:0===Object.values(e).filter(f).length)}function d(e){let t=new Error(e);throw delete t.stack,t}function c(e){return""===(e=function(e){for(;e.endsWith("\0");)e=e.slice(0,-1);return e}(e).trim())?void 0:e}function g(e){let t=function(e){let t=0;return e.ifd0.enabled&&(t+=1024),e.exif.enabled&&(t+=2048),e.makerNote&&(t+=2048),e.userComment&&(t+=1024),e.gps.enabled&&(t+=512),e.interop.enabled&&(t+=100),e.ifd1.enabled&&(t+=1024),t+2048}(e);return e.jfif.enabled&&(t+=50),e.xmp.enabled&&(t+=2e4),e.iptc.enabled&&(t+=14e3),e.icc.enabled&&(t+=6e3),t}const p=e=>String.fromCharCode.apply(null,e),m="undefined"!=typeof TextDecoder?new TextDecoder("utf-8"):void 0;function y(e){return m?m.decode(e):h?Buffer.from(e).toString("utf8"):decodeURIComponent(escape(p(e)))}class b{static from(e,t){return e instanceof this&&e.le===t?e:new b(e,void 0,void 0,t)}constructor(e,t=0,i,s){if("boolean"==typeof s&&(this.le=s),Array.isArray(e)&&(e=new Uint8Array(e)),0===e)this.byteOffset=0,this.byteLength=0;else if(e instanceof ArrayBuffer){void 0===i&&(i=e.byteLength-t);let s=new DataView(e,t,i);this._swapDataView(s)}else if(e instanceof Uint8Array||e instanceof DataView||e instanceof b){void 0===i&&(i=e.byteLength-t),(t+=e.byteOffset)+i>e.byteOffset+e.byteLength&&d("Creating view outside of available memory in ArrayBuffer");let s=new DataView(e.buffer,t,i);this._swapDataView(s)}else if("number"==typeof e){let t=new DataView(new ArrayBuffer(e));this._swapDataView(t)}else d("Invalid input argument for BufferView: "+e)}_swapArrayBuffer(e){this._swapDataView(new DataView(e))}_swapBuffer(e){this._swapDataView(new DataView(e.buffer,e.byteOffset,e.byteLength))}_swapDataView(e){this.dataView=e,this.buffer=e.buffer,this.byteOffset=e.byteOffset,this.byteLength=e.byteLength}_lengthToEnd(e){return this.byteLength-e}set(e,t,i=b){return e instanceof DataView||e instanceof b?e=new Uint8Array(e.buffer,e.byteOffset,e.byteLength):e instanceof ArrayBuffer&&(e=new Uint8Array(e)),e instanceof Uint8Array||d("BufferView.set(): Invalid data argument."),this.toUint8().set(e,t),new i(this,t,e.byteLength)}subarray(e,t){return t=t||this._lengthToEnd(e),new b(this,e,t)}toUint8(){return new Uint8Array(this.buffer,this.byteOffset,this.byteLength)}getUint8Array(e,t){return new Uint8Array(this.buffer,this.byteOffset+e,t)}getString(e=0,t=this.byteLength){return y(this.getUint8Array(e,t))}getLatin1String(e=0,t=this.byteLength){let i=this.getUint8Array(e,t);return p(i)}getUnicodeString(e=0,t=this.byteLength){const i=[];for(let s=0;s<t&&e+s<this.byteLength;s+=2)i.push(this.getUint16(e+s));return p(i)}getInt8(e){return this.dataView.getInt8(e)}getUint8(e){return this.dataView.getUint8(e)}getInt16(e,t=this.le){return this.dataView.getInt16(e,t)}getInt32(e,t=this.le){return this.dataView.getInt32(e,t)}getUint16(e,t=this.le){return this.dataView.getUint16(e,t)}getUint32(e,t=this.le){return this.dataView.getUint32(e,t)}getFloat32(e,t=this.le){return this.dataView.getFloat32(e,t)}getFloat64(e,t=this.le){return this.dataView.getFloat64(e,t)}getFloat(e,t=this.le){return this.dataView.getFloat32(e,t)}getDouble(e,t=this.le){return this.dataView.getFloat64(e,t)}getUintBytes(e,t,i){switch(t){case 1:return this.getUint8(e,i);case 2:return this.getUint16(e,i);case 4:return this.getUint32(e,i);case 8:return this.getUint64&&this.getUint64(e,i)}}getUint(e,t,i){switch(t){case 8:return this.getUint8(e,i);case 16:return this.getUint16(e,i);case 32:return this.getUint32(e,i);case 64:return this.getUint64&&this.getUint64(e,i)}}toString(e){return this.dataView.toString(e,this.constructor.name)}ensureChunk(){}}function S(e,t){d(`${e} '${t}' was not loaded, try using full build of exifr.`)}class w extends Map{constructor(e){super(),this.kind=e}get(e,t){return this.has(e)||S(this.kind,e),t&&(e in t||function(e,t){d(`Unknown ${e} '${t}'.`)}(this.kind,e),t[e].enabled||S(this.kind,e)),super.get(e)}keyList(){return Array.from(this.keys())}}var k=new w("file parser"),v=new w("segment parser"),O=new w("file reader");let x=i.fetch;const C="Invalid input argument";function P(e,t){return(i=e).startsWith("data:")||i.length>1e4?U(e,t,"base64"):r&&e.includes("://")?A(e,t,"url",B):r?U(e,t,"fs"):s?A(e,t,"url",B):void d(C);var i}async function A(e,t,i,s){return O.has(i)?U(e,t,i):s?async function(e,t){let i=await t(e);return new b(i)}(e,s):void d(`Parser ${i} is not loaded`)}async function U(e,t,i){let s=new(O.get(i))(e,t);return await s.read(),s}const B=e=>x(e).then((e=>e.arrayBuffer())),I=e=>new Promise(((t,i)=>{let s=new FileReader;s.onloadend=()=>t(s.result||new ArrayBuffer),s.onerror=i,s.readAsArrayBuffer(e)}));class F extends Map{get tagKeys(){return this.allKeys||(this.allKeys=Array.from(this.keys())),this.allKeys}get tagValues(){return this.allValues||(this.allValues=Array.from(this.values())),this.allValues}}function L(e,t,i){let s=new F;for(let[e,t]of i)s.set(e,t);if(Array.isArray(t))for(let i of t)e.set(i,s);else e.set(t,s);return s}function D(e,t,i){let s,n=e.get(t);for(s of i)n.set(s[0],s[1])}const T=new Map,z=new Map,N=new Map,V=37500,M=37510,E=33723,R=34675,j=34665,G=34853,_=40965,H=["chunked","firstChunkSize","firstChunkSizeNode","firstChunkSizeBrowser","chunkSize","chunkLimit"],W=["jfif","xmp","icc","iptc","ihdr"],$=["tiff",...W],K=["ifd0","ifd1","exif","gps","interop"],X=[...$,...K],Y=["makerNote","userComment"],q=["translateKeys","translateValues","reviveValues","multiSegment"],J=[...q,"sanitize","mergeOutput","silentErrors"];class Z{get translate(){return this.translateKeys||this.translateValues||this.reviveValues}}class Q extends Z{get needed(){return this.enabled||this.deps.size>0}constructor(e,i,s,n){if(super(),t(this,"enabled",!1),t(this,"skip",new Set),t(this,"pick",new Set),t(this,"deps",new Set),t(this,"translateKeys",!1),t(this,"translateValues",!1),t(this,"reviveValues",!1),this.key=e,this.enabled=i,this.parse=this.enabled,this.applyInheritables(n),this.canBeFiltered=K.includes(e),this.canBeFiltered&&(this.dict=T.get(e)),void 0!==s)if(Array.isArray(s))this.parse=this.enabled=!0,this.canBeFiltered&&s.length>0&&this.translateTagSet(s,this.pick);else if("object"==typeof s){if(this.enabled=!0,this.parse=!1!==s.parse,this.canBeFiltered){let{pick:e,skip:t}=s;e&&e.length>0&&this.translateTagSet(e,this.pick),t&&t.length>0&&this.translateTagSet(t,this.skip)}this.applyInheritables(s)}else!0===s||!1===s?this.parse=this.enabled=s:d(`Invalid options argument: ${s}`)}applyInheritables(e){let t,i;for(t of q)i=e[t],void 0!==i&&(this[t]=i)}translateTagSet(e,t){if(this.dict){let i,s,{tagKeys:n,tagValues:r}=this.dict;for(i of e)"string"==typeof i?(s=r.indexOf(i),-1===s&&(s=n.indexOf(Number(i))),-1!==s&&t.add(Number(n[s]))):t.add(i)}else for(let i of e)t.add(i)}finalizeFilters(){!this.enabled&&this.deps.size>0?(this.enabled=!0,re(this.pick,this.deps)):this.enabled&&this.pick.size>0&&re(this.pick,this.deps)}}var ee={jfif:!1,tiff:!0,xmp:!1,icc:!1,iptc:!1,ifd0:!0,ifd1:!1,exif:!0,gps:!0,interop:!1,ihdr:void 0,makerNote:!1,userComment:!1,multiSegment:!1,skip:[],pick:[],translateKeys:!0,translateValues:!0,reviveValues:!0,sanitize:!0,mergeOutput:!0,silentErrors:!0,chunked:!0,firstChunkSize:void 0,firstChunkSizeNode:512,firstChunkSizeBrowser:65536,chunkSize:65536,chunkLimit:5},te=new Map;class ie extends Z{static useCached(e){let t=te.get(e);return void 0!==t||(t=new this(e),te.set(e,t)),t}constructor(e){super(),!0===e?this.setupFromTrue():void 0===e?this.setupFromUndefined():Array.isArray(e)?this.setupFromArray(e):"object"==typeof e?this.setupFromObject(e):d(`Invalid options argument ${e}`),void 0===this.firstChunkSize&&(this.firstChunkSize=s?this.firstChunkSizeBrowser:this.firstChunkSizeNode),this.mergeOutput&&(this.ifd1.enabled=!1),this.filterNestedSegmentTags(),this.traverseTiffDependencyTree(),this.checkLoadedPlugins()}setupFromUndefined(){let e;for(e of H)this[e]=ee[e];for(e of J)this[e]=ee[e];for(e of Y)this[e]=ee[e];for(e of X)this[e]=new Q(e,ee[e],void 0,this)}setupFromTrue(){let e;for(e of H)this[e]=ee[e];for(e of J)this[e]=ee[e];for(e of Y)this[e]=!0;for(e of X)this[e]=new Q(e,!0,void 0,this)}setupFromArray(e){let t;for(t of H)this[t]=ee[t];for(t of J)this[t]=ee[t];for(t of Y)this[t]=ee[t];for(t of X)this[t]=new Q(t,!1,void 0,this);this.setupGlobalFilters(e,void 0,K)}setupFromObject(e){let t;for(t of(K.ifd0=K.ifd0||K.image,K.ifd1=K.ifd1||K.thumbnail,Object.assign(this,e),H))this[t]=ne(e[t],ee[t]);for(t of J)this[t]=ne(e[t],ee[t]);for(t of Y)this[t]=ne(e[t],ee[t]);for(t of $)this[t]=new Q(t,ee[t],e[t],this);for(t of K)this[t]=new Q(t,ee[t],e[t],this.tiff);this.setupGlobalFilters(e.pick,e.skip,K,X),!0===e.tiff?this.batchEnableWithBool(K,!0):!1===e.tiff?this.batchEnableWithUserValue(K,e):Array.isArray(e.tiff)?this.setupGlobalFilters(e.tiff,void 0,K):"object"==typeof e.tiff&&this.setupGlobalFilters(e.tiff.pick,e.tiff.skip,K)}batchEnableWithBool(e,t){for(let i of e)this[i].enabled=t}batchEnableWithUserValue(e,t){for(let i of e){let e=t[i];this[i].enabled=!1!==e&&void 0!==e}}setupGlobalFilters(e,t,i,s=i){if(e&&e.length){for(let e of s)this[e].enabled=!1;let t=se(e,i);for(let[e,i]of t)re(this[e].pick,i),this[e].enabled=!0}else if(t&&t.length){let e=se(t,i);for(let[t,i]of e)re(this[t].skip,i)}}filterNestedSegmentTags(){let{ifd0:e,exif:t,xmp:i,iptc:s,icc:n}=this;this.makerNote?t.deps.add(V):t.skip.add(V),this.userComment?t.deps.add(M):t.skip.add(M),i.enabled||e.skip.add(700),s.enabled||e.skip.add(E),n.enabled||e.skip.add(R)}traverseTiffDependencyTree(){let{ifd0:e,exif:t,gps:i,interop:s}=this;s.needed&&(t.deps.add(_),e.deps.add(_)),t.needed&&e.deps.add(j),i.needed&&e.deps.add(G),this.tiff.enabled=K.some((e=>!0===this[e].enabled))||this.makerNote||this.userComment;for(let e of K)this[e].finalizeFilters()}get onlyTiff(){return!W.map((e=>this[e].enabled)).some((e=>!0===e))&&this.tiff.enabled}checkLoadedPlugins(){for(let e of $)this[e].enabled&&!v.has(e)&&S("segment parser",e)}}function se(e,t){let i,s,n,r,a=[];for(n of t){for(r of(i=T.get(n),s=[],i))(e.includes(r[0])||e.includes(r[1]))&&s.push(r[0]);s.length&&a.push([n,s])}return a}function ne(e,t){return void 0!==e?e:void 0!==t?t:void 0}function re(e,t){for(let i of t)e.add(i)}t(ie,"default",ee);class ae{constructor(e){t(this,"parsers",{}),t(this,"output",{}),t(this,"errors",[]),t(this,"pushToErrors",(e=>this.errors.push(e))),this.options=ie.useCached(e)}async read(e){this.file=await function(e,t){return"string"==typeof e?P(e,t):s&&!n&&e instanceof HTMLImageElement?P(e.src,t):e instanceof Uint8Array||e instanceof ArrayBuffer||e instanceof DataView?new b(e):s&&e instanceof Blob?A(e,t,"blob",I):void d(C)}(e,this.options)}setup(){if(this.fileParser)return;let{file:e}=this,t=e.getUint16(0);for(let[i,s]of k)if(s.canHandle(e,t))return this.fileParser=new s(this.options,this.file,this.parsers),e[i]=!0;this.file.close&&this.file.close(),d("Unknown file format")}async parse(){let{output:e,errors:t}=this;return this.setup(),this.options.silentErrors?(await this.executeParsers().catch(this.pushToErrors),t.push(...this.fileParser.errors)):await this.executeParsers(),this.file.close&&this.file.close(),this.options.silentErrors&&t.length>0&&(e.errors=t),l(e)}async executeParsers(){let{output:e}=this;await this.fileParser.parse();let t=Object.values(this.parsers).map((async t=>{let i=await t.parse();t.assignToOutput(e,i)}));this.options.silentErrors&&(t=t.map((e=>e.catch(this.pushToErrors)))),await Promise.all(t)}async extractThumbnail(){this.setup();let{options:e,file:t}=this,i=v.get("tiff",e);var s;if(t.tiff?s={start:0,type:"tiff"}:t.jpeg&&(s=await this.fileParser.getOrFindSegment("tiff")),void 0===s)return;let n=await this.fileParser.ensureSegmentChunk(s),r=this.parsers.tiff=new i(n,e,t),a=await r.extractThumbnail();return t.close&&t.close(),a}}async function oe(e,t){let i=new ae(t);return await i.read(e),i.parse()}var he=Object.freeze({__proto__:null,parse:oe,Exifr:ae,fileParsers:k,segmentParsers:v,fileReaders:O,tagKeys:T,tagValues:z,tagRevivers:N,createDictionary:L,extendDictionary:D,fetchUrlAsArrayBuffer:B,readBlobAsArrayBuffer:I,chunkedProps:H,otherSegments:W,segments:$,tiffBlocks:K,segmentsAndBlocks:X,tiffExtractables:Y,inheritables:q,allFormatters:J,Options:ie});class le{constructor(e,i,s){t(this,"errors",[]),t(this,"ensureSegmentChunk",(async e=>{let t=e.start,i=e.size||65536;if(this.file.chunked)if(this.file.available(t,i))e.chunk=this.file.subarray(t,i);else try{e.chunk=await this.file.readChunk(t,i)}catch(t){d(`Couldn't read segment: ${JSON.stringify(e)}. ${t.message}`)}else this.file.byteLength>t+i?e.chunk=this.file.subarray(t,i):void 0===e.size?e.chunk=this.file.subarray(t):d("Segment unreachable: "+JSON.stringify(e));return e.chunk})),this.extendOptions&&this.extendOptions(e),this.options=e,this.file=i,this.parsers=s}injectSegment(e,t){this.options[e].enabled&&this.createParser(e,t)}createParser(e,t){let i=new(v.get(e))(t,this.options,this.file);return this.parsers[e]=i}createParsers(e){for(let t of e){let{type:e,chunk:i}=t,s=this.options[e];if(s&&s.enabled){let t=this.parsers[e];t&&t.append||t||this.createParser(e,i)}}}async readSegments(e){let t=e.map(this.ensureSegmentChunk);await Promise.all(t)}}class fe{static findPosition(e,t){let i=e.getUint16(t+2)+2,s="function"==typeof this.headerLength?this.headerLength(e,t,i):this.headerLength,n=t+s,r=i-s;return{offset:t,length:i,headerLength:s,start:n,size:r,end:n+r}}static parse(e,t={}){return new this(e,new ie({[this.type]:t}),e).parse()}normalizeInput(e){return e instanceof b?e:new b(e)}constructor(e,i={},s){t(this,"errors",[]),t(this,"raw",new Map),t(this,"handleError",(e=>{if(!this.options.silentErrors)throw e;this.errors.push(e.message)})),this.chunk=this.normalizeInput(e),this.file=s,this.type=this.constructor.type,this.globalOptions=this.options=i,this.localOptions=i[this.type],this.canTranslate=this.localOptions&&this.localOptions.translate}translate(){this.canTranslate&&(this.translated=this.translateBlock(this.raw,this.type))}get output(){return this.translated?this.translated:this.raw?Object.fromEntries(this.raw):void 0}translateBlock(e,t){let i=N.get(t),s=z.get(t),n=T.get(t),r=this.options[t],a=r.reviveValues&&!!i,o=r.translateValues&&!!s,h=r.translateKeys&&!!n,l={};for(let[t,r]of e)a&&i.has(t)?r=i.get(t)(r):o&&s.has(t)&&(r=this.translateValue(r,s.get(t))),h&&n.has(t)&&(t=n.get(t)||t),l[t]=r;return l}translateValue(e,t){return t[e]||t.DEFAULT||e}assignToOutput(e,t){this.assignObjectToOutput(e,this.constructor.type,t)}assignObjectToOutput(e,t,i){if(this.globalOptions.mergeOutput)return Object.assign(e,i);e[t]?Object.assign(e[t],i):e[t]=i}}t(fe,"headerLength",4),t(fe,"type",void 0),t(fe,"multiSegment",!1),t(fe,"canHandle",(()=>!1));function ue(e){return 192===e||194===e||196===e||219===e||221===e||218===e||254===e}function de(e){return e>=224&&e<=239}function ce(e,t,i){for(let[s,n]of v)if(n.canHandle(e,t,i))return s}class ge extends le{constructor(...e){super(...e),t(this,"appSegments",[]),t(this,"jpegSegments",[]),t(this,"unknownSegments",[])}static canHandle(e,t){return 65496===t}async parse(){await this.findAppSegments(),await this.readSegments(this.appSegments),this.mergeMultiSegments(),this.createParsers(this.mergedAppSegments||this.appSegments)}setupSegmentFinderArgs(e){!0===e?(this.findAll=!0,this.wanted=new Set(v.keyList())):(e=void 0===e?v.keyList().filter((e=>this.options[e].enabled)):e.filter((e=>this.options[e].enabled&&v.has(e))),this.findAll=!1,this.remaining=new Set(e),this.wanted=new Set(e)),this.unfinishedMultiSegment=!1}async findAppSegments(e=0,t){this.setupSegmentFinderArgs(t);let{file:i,findAll:s,wanted:n,remaining:r}=this;if(!s&&this.file.chunked&&(s=Array.from(n).some((e=>{let t=v.get(e),i=this.options[e];return t.multiSegment&&i.multiSegment})),s&&await this.file.readWhole()),e=this.findAppSegmentsInRange(e,i.byteLength),!this.options.onlyTiff&&i.chunked){let t=!1;for(;r.size>0&&!t&&(i.canReadNextChunk||this.unfinishedMultiSegment);){let{nextChunkOffset:s}=i,n=this.appSegments.some((e=>!this.file.available(e.offset||e.start,e.length||e.size)));if(t=e>s&&!n?!await i.readNextChunk(e):!await i.readNextChunk(s),void 0===(e=this.findAppSegmentsInRange(e,i.byteLength)))return}}}findAppSegmentsInRange(e,t){t-=2;let i,s,n,r,a,o,{file:h,findAll:l,wanted:f,remaining:u,options:d}=this;for(;e<t;e++)if(255===h.getUint8(e))if(i=h.getUint8(e+1),de(i)){if(s=h.getUint16(e+2),n=ce(h,e,s),n&&f.has(n)&&(r=v.get(n),a=r.findPosition(h,e),o=d[n],a.type=n,this.appSegments.push(a),!l&&(r.multiSegment&&o.multiSegment?(this.unfinishedMultiSegment=a.chunkNumber<a.chunkCount,this.unfinishedMultiSegment||u.delete(n)):u.delete(n),0===u.size)))break;d.recordUnknownSegments&&(a=fe.findPosition(h,e),a.marker=i,this.unknownSegments.push(a)),e+=s+1}else if(ue(i)){if(s=h.getUint16(e+2),218===i&&!1!==d.stopAfterSos)return;d.recordJpegSegments&&this.jpegSegments.push({offset:e,length:s,marker:i}),e+=s+1}return e}mergeMultiSegments(){if(!this.appSegments.some((e=>e.multiSegment)))return;let e=function(e,t){let i,s,n,r=new Map;for(let a=0;a<e.length;a++)i=e[a],s=i[t],r.has(s)?n=r.get(s):r.set(s,n=[]),n.push(i);return Array.from(r)}(this.appSegments,"type");this.mergedAppSegments=e.map((([e,t])=>{let i=v.get(e,this.options);if(i.handleMultiSegments){return{type:e,chunk:i.handleMultiSegments(t)}}return t[0]}))}getSegment(e){return this.appSegments.find((t=>t.type===e))}async getOrFindSegment(e){let t=this.getSegment(e);return void 0===t&&(await this.findAppSegments(0,[e]),t=this.getSegment(e)),t}}t(ge,"type","jpeg"),k.set("jpeg",ge);const pe=[void 0,1,1,2,4,8,1,1,2,4,8,4,8,4];class me extends fe{parseHeader(){var e=this.chunk.getUint16();18761===e?this.le=!0:19789===e&&(this.le=!1),this.chunk.le=this.le,this.headerParsed=!0}parseTags(e,t,i=new Map){let{pick:s,skip:n}=this.options[t];s=new Set(s);let r=s.size>0,a=0===n.size,o=this.chunk.getUint16(e);e+=2;for(let h=0;h<o;h++){let o=this.chunk.getUint16(e);if(r){if(s.has(o)&&(i.set(o,this.parseTag(e,o,t)),s.delete(o),0===s.size))break}else!a&&n.has(o)||i.set(o,this.parseTag(e,o,t));e+=12}return i}parseTag(e,t,i){let{chunk:s}=this,n=s.getUint16(e+2),r=s.getUint32(e+4),a=pe[n];if(a*r<=4?e+=8:e=s.getUint32(e+8),(n<1||n>13)&&d(`Invalid TIFF value type. block: ${i.toUpperCase()}, tag: ${t.toString(16)}, type: ${n}, offset ${e}`),e>s.byteLength&&d(`Invalid TIFF value offset. block: ${i.toUpperCase()}, tag: ${t.toString(16)}, type: ${n}, offset ${e} is outside of chunk size ${s.byteLength}`),1===n)return s.getUint8Array(e,r);if(2===n)return c(s.getString(e,r));if(7===n)return s.getUint8Array(e,r);if(1===r)return this.parseTagValue(n,e);{let t=new(function(e){switch(e){case 1:return Uint8Array;case 3:return Uint16Array;case 4:return Uint32Array;case 5:return Array;case 6:return Int8Array;case 8:return Int16Array;case 9:return Int32Array;case 10:return Array;case 11:return Float32Array;case 12:return Float64Array;default:return Array}}(n))(r),i=a;for(let s=0;s<r;s++)t[s]=this.parseTagValue(n,e),e+=i;return t}}parseTagValue(e,t){let{chunk:i}=this;switch(e){case 1:return i.getUint8(t);case 3:return i.getUint16(t);case 4:return i.getUint32(t);case 5:return i.getUint32(t)/i.getUint32(t+4);case 6:return i.getInt8(t);case 8:return i.getInt16(t);case 9:return i.getInt32(t);case 10:return i.getInt32(t)/i.getInt32(t+4);case 11:return i.getFloat(t);case 12:return i.getDouble(t);case 13:return i.getUint32(t);default:d(`Invalid tiff type ${e}`)}}}class ye extends me{static canHandle(e,t){return 225===e.getUint8(t+1)&&1165519206===e.getUint32(t+4)&&0===e.getUint16(t+8)}async parse(){this.parseHeader();let{options:e}=this;return e.ifd0.enabled&&await this.parseIfd0Block(),e.exif.enabled&&await this.safeParse("parseExifBlock"),e.gps.enabled&&await this.safeParse("parseGpsBlock"),e.interop.enabled&&await this.safeParse("parseInteropBlock"),e.ifd1.enabled&&await this.safeParse("parseThumbnailBlock"),this.createOutput()}safeParse(e){let t=this[e]();return void 0!==t.catch&&(t=t.catch(this.handleError)),t}findIfd0Offset(){void 0===this.ifd0Offset&&(this.ifd0Offset=this.chunk.getUint32(4))}findIfd1Offset(){if(void 0===this.ifd1Offset){this.findIfd0Offset();let e=this.chunk.getUint16(this.ifd0Offset),t=this.ifd0Offset+2+12*e;this.ifd1Offset=this.chunk.getUint32(t)}}parseBlock(e,t){let i=new Map;return this[t]=i,this.parseTags(e,t,i),i}async parseIfd0Block(){if(this.ifd0)return;let{file:e}=this;this.findIfd0Offset(),this.ifd0Offset<8&&d("Malformed EXIF data"),!e.chunked&&this.ifd0Offset>e.byteLength&&d(`IFD0 offset points to outside of file.\nthis.ifd0Offset: ${this.ifd0Offset}, file.byteLength: ${e.byteLength}`),e.tiff&&await e.ensureChunk(this.ifd0Offset,g(this.options));let t=this.parseBlock(this.ifd0Offset,"ifd0");return 0!==t.size?(this.exifOffset=t.get(j),this.interopOffset=t.get(_),this.gpsOffset=t.get(G),this.xmp=t.get(700),this.iptc=t.get(E),this.icc=t.get(R),this.options.sanitize&&(t.delete(j),t.delete(_),t.delete(G),t.delete(700),t.delete(E),t.delete(R)),t):void 0}async parseExifBlock(){if(this.exif)return;if(this.ifd0||await this.parseIfd0Block(),void 0===this.exifOffset)return;this.file.tiff&&await this.file.ensureChunk(this.exifOffset,g(this.options));let e=this.parseBlock(this.exifOffset,"exif");return this.interopOffset||(this.interopOffset=e.get(_)),this.makerNote=e.get(V),this.userComment=e.get(M),this.options.sanitize&&(e.delete(_),e.delete(V),e.delete(M)),this.unpack(e,41728),this.unpack(e,41729),e}unpack(e,t){let i=e.get(t);i&&1===i.length&&e.set(t,i[0])}async parseGpsBlock(){if(this.gps)return;if(this.ifd0||await this.parseIfd0Block(),void 0===this.gpsOffset)return;let e=this.parseBlock(this.gpsOffset,"gps");return e&&e.has(2)&&e.has(4)&&(e.set("latitude",be(...e.get(2),e.get(1))),e.set("longitude",be(...e.get(4),e.get(3)))),e}async parseInteropBlock(){if(!this.interop&&(this.ifd0||await this.parseIfd0Block(),void 0!==this.interopOffset||this.exif||await this.parseExifBlock(),void 0!==this.interopOffset))return this.parseBlock(this.interopOffset,"interop")}async parseThumbnailBlock(e=!1){if(!this.ifd1&&!this.ifd1Parsed&&(!this.options.mergeOutput||e))return this.findIfd1Offset(),this.ifd1Offset>0&&(this.parseBlock(this.ifd1Offset,"ifd1"),this.ifd1Parsed=!0),this.ifd1}async extractThumbnail(){if(this.headerParsed||this.parseHeader(),this.ifd1Parsed||await this.parseThumbnailBlock(!0),void 0===this.ifd1)return;let e=this.ifd1.get(513),t=this.ifd1.get(514);return this.chunk.getUint8Array(e,t)}get image(){return this.ifd0}get thumbnail(){return this.ifd1}createOutput(){let e,t,i,s={};for(t of K)if(e=this[t],!u(e))if(i=this.canTranslate?this.translateBlock(e,t):Object.fromEntries(e),this.options.mergeOutput){if("ifd1"===t)continue;Object.assign(s,i)}else s[t]=i;return this.makerNote&&(s.makerNote=this.makerNote),this.userComment&&(s.userComment=this.userComment),s}assignToOutput(e,t){if(this.globalOptions.mergeOutput)Object.assign(e,t);else for(let[i,s]of Object.entries(t))this.assignObjectToOutput(e,i,s)}}function be(e,t,i,s){var n=e+t/60+i/3600;return"S"!==s&&"W"!==s||(n*=-1),n}t(ye,"type","tiff"),t(ye,"headerLength",10),v.set("tiff",ye);var Se=Object.freeze({__proto__:null,default:he,Exifr:ae,fileParsers:k,segmentParsers:v,fileReaders:O,tagKeys:T,tagValues:z,tagRevivers:N,createDictionary:L,extendDictionary:D,fetchUrlAsArrayBuffer:B,readBlobAsArrayBuffer:I,chunkedProps:H,otherSegments:W,segments:$,tiffBlocks:K,segmentsAndBlocks:X,tiffExtractables:Y,inheritables:q,allFormatters:J,Options:ie,parse:oe});const we={ifd0:!1,ifd1:!1,exif:!1,gps:!1,interop:!1,sanitize:!1,reviveValues:!0,translateKeys:!1,translateValues:!1,mergeOutput:!1},ke=Object.assign({},we,{firstChunkSize:4e4,gps:[1,2,3,4]});async function ve(e){let t=new ae(ke);await t.read(e);let i=await t.parse();if(i&&i.gps){let{latitude:e,longitude:t}=i.gps;return{latitude:e,longitude:t}}}const Oe=Object.assign({},we,{tiff:!1,ifd1:!0,mergeOutput:!1});async function xe(e){let t=new ae(Oe);await t.read(e);let i=await t.extractThumbnail();return i&&h?a.from(i):i}async function Ce(e){let t=await this.thumbnail(e);if(void 0!==t){let e=new Blob([t]);return URL.createObjectURL(e)}}const Pe=Object.assign({},we,{firstChunkSize:4e4,ifd0:[274]});async function Ae(e){let t=new ae(Pe);await t.read(e);let i=await t.parse();if(i&&i.ifd0)return i.ifd0[274]}const Ue=Object.freeze({1:{dimensionSwapped:!1,scaleX:1,scaleY:1,deg:0,rad:0},2:{dimensionSwapped:!1,scaleX:-1,scaleY:1,deg:0,rad:0},3:{dimensionSwapped:!1,scaleX:1,scaleY:1,deg:180,rad:180*Math.PI/180},4:{dimensionSwapped:!1,scaleX:-1,scaleY:1,deg:180,rad:180*Math.PI/180},5:{dimensionSwapped:!0,scaleX:1,scaleY:-1,deg:90,rad:90*Math.PI/180},6:{dimensionSwapped:!0,scaleX:1,scaleY:1,deg:90,rad:90*Math.PI/180},7:{dimensionSwapped:!0,scaleX:1,scaleY:-1,deg:270,rad:270*Math.PI/180},8:{dimensionSwapped:!0,scaleX:1,scaleY:1,deg:270,rad:270*Math.PI/180}});if(e.rotateCanvas=!0,e.rotateCss=!0,"object"==typeof navigator){let t=navigator.userAgent;if(t.includes("iPad")||t.includes("iPhone")){let i=t.match(/OS (\d+)_(\d+)/);if(i){let[,t,s]=i,n=Number(t)+.1*Number(s);e.rotateCanvas=n<13.4,e.rotateCss=!1}}else if(t.includes("OS X 10")){let[,i]=t.match(/OS X 10[_.](\d+)/);e.rotateCanvas=e.rotateCss=Number(i)<15}if(t.includes("Chrome/")){let[,i]=t.match(/Chrome\/(\d+)/);e.rotateCanvas=e.rotateCss=Number(i)<81}else if(t.includes("Firefox/")){let[,i]=t.match(/Firefox\/(\d+)/);e.rotateCanvas=e.rotateCss=Number(i)<77}}async function Be(t){let i=await Ae(t);return Object.assign({canvas:e.rotateCanvas,css:e.rotateCss},Ue[i])}class Ie extends b{constructor(...e){super(...e),t(this,"ranges",new Fe),0!==this.byteLength&&this.ranges.add(0,this.byteLength)}_tryExtend(e,t,i){if(0===e&&0===this.byteLength&&i){let e=new DataView(i.buffer||i,i.byteOffset,i.byteLength);this._swapDataView(e)}else{let i=e+t;if(i>this.byteLength){let{dataView:e}=this._extend(i);this._swapDataView(e)}}}_extend(e){let t;t=h?a.allocUnsafe(e):new Uint8Array(e);let i=new DataView(t.buffer,t.byteOffset,t.byteLength);return t.set(new Uint8Array(this.buffer,this.byteOffset,this.byteLength),0),{uintView:t,dataView:i}}subarray(e,t,i=!1){return t=t||this._lengthToEnd(e),i&&this._tryExtend(e,t),this.ranges.add(e,t),super.subarray(e,t)}set(e,t,i=!1){i&&this._tryExtend(t,e.byteLength,e);let s=super.set(e,t);return this.ranges.add(t,s.byteLength),s}async ensureChunk(e,t){this.chunked&&(this.ranges.available(e,t)||await this.readChunk(e,t))}available(e,t){return this.ranges.available(e,t)}}class Fe{constructor(){t(this,"list",[])}get length(){return this.list.length}add(e,t,i=0){let s=e+t,n=this.list.filter((t=>Le(e,t.offset,s)||Le(e,t.end,s)));if(n.length>0){e=Math.min(e,...n.map((e=>e.offset))),s=Math.max(s,...n.map((e=>e.end))),t=s-e;let i=n.shift();i.offset=e,i.length=t,i.end=s,this.list=this.list.filter((e=>!n.includes(e)))}else this.list.push({offset:e,length:t,end:s})}available(e,t){let i=e+t;return this.list.some((t=>t.offset<=e&&i<=t.end))}}function Le(e,t,i){return e<=t&&t<=i}class De extends Ie{constructor(e,i){super(0),t(this,"chunksRead",0),this.input=e,this.options=i}async readWhole(){this.chunked=!1,await this.readChunk(this.nextChunkOffset)}async readChunked(){this.chunked=!0,await this.readChunk(0,this.options.firstChunkSize)}async readNextChunk(e=this.nextChunkOffset){if(this.fullyRead)return this.chunksRead++,!1;let t=this.options.chunkSize,i=await this.readChunk(e,t);return!!i&&i.byteLength===t}async readChunk(e,t){if(this.chunksRead++,0!==(t=this.safeWrapAddress(e,t)))return this._readChunk(e,t)}safeWrapAddress(e,t){return void 0!==this.size&&e+t>this.size?Math.max(0,this.size-e):t}get nextChunkOffset(){if(0!==this.ranges.list.length)return this.ranges.list[0].length}get canReadNextChunk(){return this.chunksRead<this.options.chunkLimit}get fullyRead(){return void 0!==this.size&&this.nextChunkOffset===this.size}read(){return this.options.chunked?this.readChunked():this.readWhole()}close(){}}O.set("blob",class extends De{async readWhole(){this.chunked=!1;let e=await I(this.input);this._swapArrayBuffer(e)}readChunked(){return this.chunked=!0,this.size=this.input.size,super.readChunked()}async _readChunk(e,t){let i=t?e+t:void 0,s=this.input.slice(e,i),n=await I(s);return this.set(n,e,!0)}});var Te=Object.freeze({__proto__:null,default:Se,Exifr:ae,fileParsers:k,segmentParsers:v,fileReaders:O,tagKeys:T,tagValues:z,tagRevivers:N,createDictionary:L,extendDictionary:D,fetchUrlAsArrayBuffer:B,readBlobAsArrayBuffer:I,chunkedProps:H,otherSegments:W,segments:$,tiffBlocks:K,segmentsAndBlocks:X,tiffExtractables:Y,inheritables:q,allFormatters:J,Options:ie,parse:oe,gpsOnlyOptions:ke,gps:ve,thumbnailOnlyOptions:Oe,thumbnail:xe,thumbnailUrl:Ce,orientationOnlyOptions:Pe,orientation:Ae,rotations:Ue,get rotateCanvas(){return e.rotateCanvas},get rotateCss(){return e.rotateCss},rotation:Be});O.set("url",class extends De{async readWhole(){this.chunked=!1;let e=await B(this.input);e instanceof ArrayBuffer?this._swapArrayBuffer(e):e instanceof Uint8Array&&this._swapBuffer(e)}async _readChunk(e,t){let i=t?e+t-1:void 0,s=this.options.httpHeaders||{};(e||i)&&(s.range=`bytes=${[e,i].join("-")}`);let n=await x(this.input,{headers:s}),r=await n.arrayBuffer(),a=r.byteLength;if(416!==n.status)return a!==t&&(this.size=e+a),this.set(r,e,!0)}});b.prototype.getUint64=function(e){let t=this.getUint32(e),i=this.getUint32(e+4);return t<1048575?t<<32|i:void 0!==typeof o?(console.warn("Using BigInt because of type 64uint but JS can only handle 53b numbers."),o(t)<<o(32)|o(i)):void d("Trying to read 64b value but JS can only handle 53b numbers.")};class ze extends le{parseBoxes(e=0){let t=[];for(;e<this.file.byteLength-4;){let i=this.parseBoxHead(e);if(t.push(i),0===i.length)break;e+=i.length}return t}parseSubBoxes(e){e.boxes=this.parseBoxes(e.start)}findBox(e,t){return void 0===e.boxes&&this.parseSubBoxes(e),e.boxes.find((e=>e.kind===t))}parseBoxHead(e){let t=this.file.getUint32(e),i=this.file.getString(e+4,4),s=e+8;return 1===t&&(t=this.file.getUint64(e+8),s+=8),{offset:e,length:t,kind:i,start:s}}parseBoxFullHead(e){if(void 0!==e.version)return;let t=this.file.getUint32(e.start);e.version=t>>24,e.start+=4}}class Ne extends ze{static canHandle(e,t){if(0!==t)return!1;let i=e.getUint16(2);if(i>50)return!1;let s=16,n=[];for(;s<i;)n.push(e.getString(s,4)),s+=4;return n.includes(this.type)}async parse(){let e=this.file.getUint32(0),t=this.parseBoxHead(e);for(;"meta"!==t.kind;)e+=t.length,await this.file.ensureChunk(e,16),t=this.parseBoxHead(e);await this.file.ensureChunk(t.offset,t.length),this.parseBoxFullHead(t),this.parseSubBoxes(t),this.options.icc.enabled&&await this.findIcc(t),this.options.tiff.enabled&&await this.findExif(t)}async registerSegment(e,t,i){await this.file.ensureChunk(t,i);let s=this.file.subarray(t,i);this.createParser(e,s)}async findIcc(e){let t=this.findBox(e,"iprp");if(void 0===t)return;let i=this.findBox(t,"ipco");if(void 0===i)return;let s=this.findBox(i,"colr");void 0!==s&&await this.registerSegment("icc",s.offset+12,s.length)}async findExif(e){let t=this.findBox(e,"iinf");if(void 0===t)return;let i=this.findBox(e,"iloc");if(void 0===i)return;let s=this.findExifLocIdInIinf(t),n=this.findExtentInIloc(i,s);if(void 0===n)return;let[r,a]=n;await this.file.ensureChunk(r,a);let o=4+this.file.getUint32(r);r+=o,a-=o,await this.registerSegment("tiff",r,a)}findExifLocIdInIinf(e){this.parseBoxFullHead(e);let t,i,s,n,r=e.start,a=this.file.getUint16(r);for(r+=2;a--;){if(t=this.parseBoxHead(r),this.parseBoxFullHead(t),i=t.start,t.version>=2&&(s=3===t.version?4:2,n=this.file.getString(i+s+2,4),"Exif"===n))return this.file.getUintBytes(i,s);r+=t.length}}get8bits(e){let t=this.file.getUint8(e);return[t>>4,15&t]}findExtentInIloc(e,t){this.parseBoxFullHead(e);let i=e.start,[s,n]=this.get8bits(i++),[r,a]=this.get8bits(i++),o=2===e.version?4:2,h=1===e.version||2===e.version?2:0,l=a+s+n,f=2===e.version?4:2,u=this.file.getUintBytes(i,f);for(i+=f;u--;){let e=this.file.getUintBytes(i,o);i+=o+h+2+r;let f=this.file.getUint16(i);if(i+=2,e===t)return f>1&&console.warn("ILOC box has more than one extent but we're only processing one\nPlease create an issue at https://github.com/MikeKovarik/exifr with this file"),[this.file.getUintBytes(i+a,s),this.file.getUintBytes(i+a+s,n)];i+=f*l}}}class Ve extends Ne{}t(Ve,"type","heic");class Me extends Ne{}t(Me,"type","avif"),k.set("heic",Ve),k.set("avif",Me),L(T,["ifd0","ifd1"],[[256,"ImageWidth"],[257,"ImageHeight"],[258,"BitsPerSample"],[259,"Compression"],[262,"PhotometricInterpretation"],[270,"ImageDescription"],[271,"Make"],[272,"Model"],[273,"StripOffsets"],[274,"Orientation"],[277,"SamplesPerPixel"],[278,"RowsPerStrip"],[279,"StripByteCounts"],[282,"XResolution"],[283,"YResolution"],[284,"PlanarConfiguration"],[296,"ResolutionUnit"],[301,"TransferFunction"],[305,"Software"],[306,"ModifyDate"],[315,"Artist"],[316,"HostComputer"],[317,"Predictor"],[318,"WhitePoint"],[319,"PrimaryChromaticities"],[513,"ThumbnailOffset"],[514,"ThumbnailLength"],[529,"YCbCrCoefficients"],[530,"YCbCrSubSampling"],[531,"YCbCrPositioning"],[532,"ReferenceBlackWhite"],[700,"ApplicationNotes"],[33432,"Copyright"],[33723,"IPTC"],[34665,"ExifIFD"],[34675,"ICC"],[34853,"GpsIFD"],[330,"SubIFD"],[40965,"InteropIFD"],[40091,"XPTitle"],[40092,"XPComment"],[40093,"XPAuthor"],[40094,"XPKeywords"],[40095,"XPSubject"]]),L(T,"exif",[[33434,"ExposureTime"],[33437,"FNumber"],[34850,"ExposureProgram"],[34852,"SpectralSensitivity"],[34855,"ISO"],[34858,"TimeZoneOffset"],[34859,"SelfTimerMode"],[34864,"SensitivityType"],[34865,"StandardOutputSensitivity"],[34866,"RecommendedExposureIndex"],[34867,"ISOSpeed"],[34868,"ISOSpeedLatitudeyyy"],[34869,"ISOSpeedLatitudezzz"],[36864,"ExifVersion"],[36867,"DateTimeOriginal"],[36868,"CreateDate"],[36873,"GooglePlusUploadCode"],[36880,"OffsetTime"],[36881,"OffsetTimeOriginal"],[36882,"OffsetTimeDigitized"],[37121,"ComponentsConfiguration"],[37122,"CompressedBitsPerPixel"],[37377,"ShutterSpeedValue"],[37378,"ApertureValue"],[37379,"BrightnessValue"],[37380,"ExposureCompensation"],[37381,"MaxApertureValue"],[37382,"SubjectDistance"],[37383,"MeteringMode"],[37384,"LightSource"],[37385,"Flash"],[37386,"FocalLength"],[37393,"ImageNumber"],[37394,"SecurityClassification"],[37395,"ImageHistory"],[37396,"SubjectArea"],[37500,"MakerNote"],[37510,"UserComment"],[37520,"SubSecTime"],[37521,"SubSecTimeOriginal"],[37522,"SubSecTimeDigitized"],[37888,"AmbientTemperature"],[37889,"Humidity"],[37890,"Pressure"],[37891,"WaterDepth"],[37892,"Acceleration"],[37893,"CameraElevationAngle"],[40960,"FlashpixVersion"],[40961,"ColorSpace"],[40962,"ExifImageWidth"],[40963,"ExifImageHeight"],[40964,"RelatedSoundFile"],[41483,"FlashEnergy"],[41486,"FocalPlaneXResolution"],[41487,"FocalPlaneYResolution"],[41488,"FocalPlaneResolutionUnit"],[41492,"SubjectLocation"],[41493,"ExposureIndex"],[41495,"SensingMethod"],[41728,"FileSource"],[41729,"SceneType"],[41730,"CFAPattern"],[41985,"CustomRendered"],[41986,"ExposureMode"],[41987,"WhiteBalance"],[41988,"DigitalZoomRatio"],[41989,"FocalLengthIn35mmFormat"],[41990,"SceneCaptureType"],[41991,"GainControl"],[41992,"Contrast"],[41993,"Saturation"],[41994,"Sharpness"],[41996,"SubjectDistanceRange"],[42016,"ImageUniqueID"],[42032,"OwnerName"],[42033,"SerialNumber"],[42034,"LensInfo"],[42035,"LensMake"],[42036,"LensModel"],[42037,"LensSerialNumber"],[42080,"CompositeImage"],[42081,"CompositeImageCount"],[42082,"CompositeImageExposureTimes"],[42240,"Gamma"],[59932,"Padding"],[59933,"OffsetSchema"],[65e3,"OwnerName"],[65001,"SerialNumber"],[65002,"Lens"],[65100,"RawFile"],[65101,"Converter"],[65102,"WhiteBalance"],[65105,"Exposure"],[65106,"Shadows"],[65107,"Brightness"],[65108,"Contrast"],[65109,"Saturation"],[65110,"Sharpness"],[65111,"Smoothness"],[65112,"MoireFilter"],[40965,"InteropIFD"]]),L(T,"gps",[[0,"GPSVersionID"],[1,"GPSLatitudeRef"],[2,"GPSLatitude"],[3,"GPSLongitudeRef"],[4,"GPSLongitude"],[5,"GPSAltitudeRef"],[6,"GPSAltitude"],[7,"GPSTimeStamp"],[8,"GPSSatellites"],[9,"GPSStatus"],[10,"GPSMeasureMode"],[11,"GPSDOP"],[12,"GPSSpeedRef"],[13,"GPSSpeed"],[14,"GPSTrackRef"],[15,"GPSTrack"],[16,"GPSImgDirectionRef"],[17,"GPSImgDirection"],[18,"GPSMapDatum"],[19,"GPSDestLatitudeRef"],[20,"GPSDestLatitude"],[21,"GPSDestLongitudeRef"],[22,"GPSDestLongitude"],[23,"GPSDestBearingRef"],[24,"GPSDestBearing"],[25,"GPSDestDistanceRef"],[26,"GPSDestDistance"],[27,"GPSProcessingMethod"],[28,"GPSAreaInformation"],[29,"GPSDateStamp"],[30,"GPSDifferential"],[31,"GPSHPositioningError"]]),L(z,["ifd0","ifd1"],[[274,{1:"Horizontal (normal)",2:"Mirror horizontal",3:"Rotate 180",4:"Mirror vertical",5:"Mirror horizontal and rotate 270 CW",6:"Rotate 90 CW",7:"Mirror horizontal and rotate 90 CW",8:"Rotate 270 CW"}],[296,{1:"None",2:"inches",3:"cm"}]]);let Ee=L(z,"exif",[[34850,{0:"Not defined",1:"Manual",2:"Normal program",3:"Aperture priority",4:"Shutter priority",5:"Creative program",6:"Action program",7:"Portrait mode",8:"Landscape mode"}],[37121,{0:"-",1:"Y",2:"Cb",3:"Cr",4:"R",5:"G",6:"B"}],[37383,{0:"Unknown",1:"Average",2:"CenterWeightedAverage",3:"Spot",4:"MultiSpot",5:"Pattern",6:"Partial",255:"Other"}],[37384,{0:"Unknown",1:"Daylight",2:"Fluorescent",3:"Tungsten (incandescent light)",4:"Flash",9:"Fine weather",10:"Cloudy weather",11:"Shade",12:"Daylight fluorescent (D 5700 - 7100K)",13:"Day white fluorescent (N 4600 - 5400K)",14:"Cool white fluorescent (W 3900 - 4500K)",15:"White fluorescent (WW 3200 - 3700K)",17:"Standard light A",18:"Standard light B",19:"Standard light C",20:"D55",21:"D65",22:"D75",23:"D50",24:"ISO studio tungsten",255:"Other"}],[37385,{0:"Flash did not fire",1:"Flash fired",5:"Strobe return light not detected",7:"Strobe return light detected",9:"Flash fired, compulsory flash mode",13:"Flash fired, compulsory flash mode, return light not detected",15:"Flash fired, compulsory flash mode, return light detected",16:"Flash did not fire, compulsory flash mode",24:"Flash did not fire, auto mode",25:"Flash fired, auto mode",29:"Flash fired, auto mode, return light not detected",31:"Flash fired, auto mode, return light detected",32:"No flash function",65:"Flash fired, red-eye reduction mode",69:"Flash fired, red-eye reduction mode, return light not detected",71:"Flash fired, red-eye reduction mode, return light detected",73:"Flash fired, compulsory flash mode, red-eye reduction mode",77:"Flash fired, compulsory flash mode, red-eye reduction mode, return light not detected",79:"Flash fired, compulsory flash mode, red-eye reduction mode, return light detected",89:"Flash fired, auto mode, red-eye reduction mode",93:"Flash fired, auto mode, return light not detected, red-eye reduction mode",95:"Flash fired, auto mode, return light detected, red-eye reduction mode"}],[41495,{1:"Not defined",2:"One-chip color area sensor",3:"Two-chip color area sensor",4:"Three-chip color area sensor",5:"Color sequential area sensor",7:"Trilinear sensor",8:"Color sequential linear sensor"}],[41728,{1:"Film Scanner",2:"Reflection Print Scanner",3:"Digital Camera"}],[41729,{1:"Directly photographed"}],[41985,{0:"Normal",1:"Custom",2:"HDR (no original saved)",3:"HDR (original saved)",4:"Original (for HDR)",6:"Panorama",7:"Portrait HDR",8:"Portrait"}],[41986,{0:"Auto",1:"Manual",2:"Auto bracket"}],[41987,{0:"Auto",1:"Manual"}],[41990,{0:"Standard",1:"Landscape",2:"Portrait",3:"Night",4:"Other"}],[41991,{0:"None",1:"Low gain up",2:"High gain up",3:"Low gain down",4:"High gain down"}],[41996,{0:"Unknown",1:"Macro",2:"Close",3:"Distant"}],[42080,{0:"Unknown",1:"Not a Composite Image",2:"General Composite Image",3:"Composite Image Captured While Shooting"}]]);const Re={1:"No absolute unit of measurement",2:"Inch",3:"Centimeter"};Ee.set(37392,Re),Ee.set(41488,Re);const je={0:"Normal",1:"Low",2:"High"};function Ge(e){return"object"==typeof e&&void 0!==e.length?e[0]:e}function _e(e){let t=Array.from(e).slice(1);return t[1]>15&&(t=t.map((e=>String.fromCharCode(e)))),"0"!==t[2]&&0!==t[2]||t.pop(),t.join(".")}function He(e){if("string"==typeof e){var[t,i,s,n,r,a]=e.trim().split(/[-: ]/g).map(Number),o=new Date(t,i-1,s);return Number.isNaN(n)||Number.isNaN(r)||Number.isNaN(a)||(o.setHours(n),o.setMinutes(r),o.setSeconds(a)),Number.isNaN(+o)?e:o}}function We(e){if("string"==typeof e)return e;let t=[];if(0===e[1]&&0===e[e.length-1])for(let i=0;i<e.length;i+=2)t.push($e(e[i+1],e[i]));else for(let i=0;i<e.length;i+=2)t.push($e(e[i],e[i+1]));return c(String.fromCodePoint(...t))}function $e(e,t){return e<<8|t}Ee.set(41992,je),Ee.set(41993,je),Ee.set(41994,je),L(N,["ifd0","ifd1"],[[50827,function(e){return"string"!=typeof e?y(e):e}],[306,He],[40091,We],[40092,We],[40093,We],[40094,We],[40095,We]]),L(N,"exif",[[40960,_e],[36864,_e],[36867,He],[36868,He],[40962,Ge],[40963,Ge]]),L(N,"gps",[[0,e=>Array.from(e).join(".")],[7,e=>Array.from(e).join(":")]]);const Ke="http://ns.adobe.com/",Xe="http://ns.adobe.com/xmp/extension/";class Ye extends fe{static canHandle(e,t){return 225===e.getUint8(t+1)&&1752462448===e.getUint32(t+4)&&e.getString(t+4,Ke.length)===Ke}static headerLength(e,t){return e.getString(t+4,Xe.length)===Xe?79:4+"http://ns.adobe.com/xap/1.0/".length+1}static findPosition(e,t){let i=super.findPosition(e,t);return i.multiSegment=i.extended=79===i.headerLength,i.multiSegment?(i.chunkCount=e.getUint8(t+72),i.chunkNumber=e.getUint8(t+76),0!==e.getUint8(t+77)&&i.chunkNumber++):(i.chunkCount=1/0,i.chunkNumber=-1),i}static handleMultiSegments(e){return e.map((e=>e.chunk.getString())).join("")}normalizeInput(e){return"string"==typeof e?e:b.from(e).getString()}parse(e=this.chunk){if(!this.localOptions.parse)return e;e=function(e){let t={},i={};for(let e of rt)t[e]=[],i[e]=0;return e.replace(at,((e,s,n)=>{if("<"===s){let s=++i[n];return t[n].push(s),`${e}#${s}`}return`${e}#${t[n].pop()}`}))}(e);let t=Ze.findAll(e,"rdf","Description");0===t.length&&t.push(new Ze("rdf","Description",void 0,e));let i,s={};for(let e of t)for(let t of e.properties)i=it(t.ns,s),Qe(t,i);return function(e){let t;for(let i in e)t=e[i]=l(e[i]),void 0===t&&delete e[i];return l(e)}(s)}assignToOutput(e,t){if(this.localOptions.parse)for(let[i,s]of Object.entries(t))switch(i){case"tiff":this.assignObjectToOutput(e,"ifd0",s);break;case"exif":this.assignObjectToOutput(e,"exif",s);break;case"xmlns":break;default:this.assignObjectToOutput(e,i,s)}else e.xmp=t}}t(Ye,"type","xmp"),t(Ye,"multiSegment",!0),v.set("xmp",Ye);class qe{static findAll(e){return st(e,/([a-zA-Z0-9-]+):([a-zA-Z0-9-]+)=("[^"]*"|'[^']*')/gm).map(qe.unpackMatch)}static unpackMatch(e){let t=e[1],i=e[2],s=e[3].slice(1,-1);return s=nt(s),new qe(t,i,s)}constructor(e,t,i){this.ns=e,this.name=t,this.value=i}serialize(){return this.value}}const Je="[\\w\\d-]+";class Ze{static findAll(e,t,i){if(void 0!==t||void 0!==i){t=t||Je,i=i||Je;var s=new RegExp(`<(${t}):(${i})(#\\d+)?((\\s+?[\\w\\d-:]+=("[^"]*"|'[^']*'))*\\s*)(\\/>|>([\\s\\S]*?)<\\/\\1:\\2\\3>)`,"gm")}else s=/<([\w\d-]+):([\w\d-]+)(#\d+)?((\s+?[\w\d-:]+=("[^"]*"|'[^']*'))*\s*)(\/>|>([\s\S]*?)<\/\1:\2\3>)/gm;return st(e,s).map(Ze.unpackMatch)}static unpackMatch(e){let t=e[1],i=e[2],s=e[4],n=e[8];return new Ze(t,i,s,n)}constructor(e,t,i,s){this.ns=e,this.name=t,this.attrString=i,this.innerXml=s,this.attrs=qe.findAll(i),this.children=Ze.findAll(s),this.value=0===this.children.length?nt(s):void 0,this.properties=[...this.attrs,...this.children]}get isPrimitive(){return void 0!==this.value&&0===this.attrs.length&&0===this.children.length}get isListContainer(){return 1===this.children.length&&this.children[0].isList}get isList(){let{ns:e,name:t}=this;return"rdf"===e&&("Seq"===t||"Bag"===t||"Alt"===t)}get isListItem(){return"rdf"===this.ns&&"li"===this.name}serialize(){if(0===this.properties.length&&void 0===this.value)return;if(this.isPrimitive)return this.value;if(this.isListContainer)return this.children[0].serialize();if(this.isList)return tt(this.children.map(et));if(this.isListItem&&1===this.children.length&&0===this.attrs.length)return this.children[0].serialize();let e={};for(let t of this.properties)Qe(t,e);return void 0!==this.value&&(e.value=this.value),l(e)}}function Qe(e,t){let i=e.serialize();void 0!==i&&(t[e.name]=i)}var et=e=>e.serialize(),tt=e=>1===e.length?e[0]:e,it=(e,t)=>t[e]?t[e]:t[e]={};function st(e,t){let i,s=[];if(!e)return s;for(;null!==(i=t.exec(e));)s.push(i);return s}function nt(e){if(function(e){return null==e||"null"===e||"undefined"===e||""===e||""===e.trim()}(e))return;let t=Number(e);if(!Number.isNaN(t))return t;let i=e.toLowerCase();return"true"===i||"false"!==i&&e.trim()}const rt=["rdf:li","rdf:Seq","rdf:Bag","rdf:Alt","rdf:Description"],at=new RegExp(`(<|\\/)(${rt.join("|")})`,"g");e.Exifr=ae,e.Options=ie,e.allFormatters=J,e.chunkedProps=H,e.createDictionary=L,e.default=Te,e.extendDictionary=D,e.fetchUrlAsArrayBuffer=B,e.fileParsers=k,e.fileReaders=O,e.gps=ve,e.gpsOnlyOptions=ke,e.inheritables=q,e.orientation=Ae,e.orientationOnlyOptions=Pe,e.otherSegments=W,e.parse=oe,e.readBlobAsArrayBuffer=I,e.rotation=Be,e.rotations=Ue,e.segmentParsers=v,e.segments=$,e.segmentsAndBlocks=X,e.tagKeys=T,e.tagRevivers=N,e.tagValues=z,e.thumbnail=xe,e.thumbnailOnlyOptions=Oe,e.thumbnailUrl=Ce,e.tiffBlocks=K,e.tiffExtractables=Y,Object.defineProperty(e,"__esModule",{value:!0})}));

;
/* Shared logical and export sizes. Old projects remain 4:5. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FrameFormats=api})(typeof window==='undefined'?globalThis:window,()=>{
  const options=[{id:'4:5',name:'Vertical · 4:5',width:1080,height:1350},{id:'1:1',name:'Cuadrado · 1:1',width:1080,height:1080},{id:'9:16',name:'Pantalla · 9:16',width:1080,height:1920}];
  const get=id=>options.find(f=>f.id===id)||options[0];
  const dimensions=id=>{const f=get(id);return [340,340*f.height/f.width]};
  // Preserve hand edits and fixed pages with a uniform transform, never stretch photos.
  function fitPage(page,id){
    const [w,h]=dimensions(page.frameFormat),[W,H]=dimensions(id),k=Math.min(W/w,H/h),dx=(W-w*k)/2,dy=(H-h*k)/2;
    for(const l of page.layers){l.x=page.storySpan?(l.x+page.storySpan.seg*w)*k-page.storySpan.seg*W+page.storySpan.span*dx:l.x*k+dx;l.y=l.y*k+dy;if(Number.isFinite(l.w))l.w*=k;if(Number.isFinite(l.h))l.h*=k;if(Number.isFinite(l.size))l.size*=k}
    const r=page.frameCaptionRegion;if(r){r.x=(r.x*w*k+dx)/W;r.y=(r.y*h*k+dy)/H;r.w=r.w*w*k/W;if(r.h)r.h=r.h*h*k/H}
    page.frameFormat=get(id).id;return page;
  }
  return {options,get,dimensions,fitPage};
});

;
/* The editor, regular history and quick undo use the same snapshot contract. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FrameProjectState = api;
})(typeof window !== 'undefined' ? window : globalThis, () => {
  const defaults = {
    slides: [], currentSlide: 0, randomMode: 'all', showSafe: false,
    frameInactivePhotoIds: [], frameFormat: '4:5', frameVariationScope: 'all', finish: 'clean', finishIntensity: 100, photoEditMode: 'crop', frameBrief: null,
    frameTemplateFamily: '', frameCaption: '', frameArtDirection: '',
    frameLastDesign: null, frameBackground: 'collection', frameBackgroundColor: null,
    frameDesign: {spacing:'balanced',border:'collection'}, frameTreatment: 'gallery', frameNarrative: '', heroPhotoId: null, frameLocation: null
  };
  const copy = value => JSON.parse(JSON.stringify(value));
  function snapshot(state) {
    return copy(Object.fromEntries(Object.entries(defaults).map(([key, value]) =>
      [key, state[key] === undefined ? value : state[key]])));
  }
  function apply(state, saved) {
    Object.assign(state, snapshot(saved));
    state.currentSlide = Math.max(0, Math.min(state.currentSlide, state.slides.length - 1));
    state.selected = state.selectedType = null;
  }
  return {snapshot, apply};
});

;
/* Explicit synchronous hooks replace nested reassignments of renderAll/saveProject. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FrameLifecycle = api;
})(typeof window !== 'undefined' ? window : globalThis, () => {
  const hooks = new Map();
  function on(event, callback) {
    const listeners = hooks.get(event) || new Set();
    listeners.add(callback); hooks.set(event, listeners);
    return () => listeners.delete(callback);
  }
  function emit(event, ...args) {
    for (const callback of [...(hooks.get(event) || [])]) callback(...args);
  }
  return {on, emit};
});

;
/* Finishes affect the entire composition: background, photos, paper and text.
 * Pixel rendering also works on WebKit without CanvasRenderingContext2D.filter. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FrameFinish = api;
})(typeof window !== 'undefined' ? window : globalThis, () => {
  const recipes = {
    clean: [], film: [['contrast', 1.02], ['saturate', .88], ['sepia', .13]],
    soft: [['contrast', .96], ['saturate', .93], ['brightness', 1.02]],
    mono: [['grayscale', 1], ['contrast', 1.05]],
    punchy: [['contrast', 1.08], ['saturate', 1.18]],
    vintage_matte: [["contrast",0.88],["saturate",0.68],["sepia",0.2],["brightness",1.035]],
    espresso: [["contrast",0.94],["saturate",0.64],["sepia",0.36],["brightness",0.96]],
    olive: [["contrast",0.9],["saturate",0.52],["sepia",0.16]],
    blue_hour: [["contrast",0.91],["saturate",0.56],["brightness",1.06]],
    nostalgic_90s: [["contrast",0.93],["saturate",0.79],["sepia",0.12],["brightness",1.02]],
    silver_fade: [["grayscale",1],["contrast",0.82],["brightness",1.035]]
  };
  const recipe = (finish,intensity=100) => {
    const n=Number(intensity),t=Number.isFinite(n)?Math.max(0,Math.min(1,n/100)):1;
    if(t===0)return [];
    return (recipes[finish]||recipes.clean).map(([name,value])=>{
      const neutral=['sepia','grayscale'].includes(name)?0:1;
      return [name,Number((neutral+(value-neutral)*t).toFixed(6))];
    });
  };
  const clamp = n => Math.max(0, Math.min(255, n));
  function filter(finish,intensity=100) { return recipe(finish,intensity).map(([name, value]) => `${name}(${value})`).join(' ') || 'none'; }
  function apply(imageData, finish, intensity=100) {
    const steps = recipe(finish,intensity), data = imageData.data;
    if (!steps.length) return imageData;
    for (let i = 0; i < data.length; i += 4) {
      let r = data[i], g = data[i + 1], b = data[i + 2];
      for (const [name, amount] of steps) {
        if (name === 'contrast') { r = (r - 127.5) * amount + 127.5; g = (g - 127.5) * amount + 127.5; b = (b - 127.5) * amount + 127.5; }
        if (name === 'brightness') { r *= amount; g *= amount; b *= amount; }
        if (name === 'saturate' || name === 'grayscale') {
          const saturation = name === 'grayscale' ? 1 - amount : amount;
          const y = .2126 * r + .7152 * g + .0722 * b;
          r = y + (r - y) * saturation; g = y + (g - y) * saturation; b = y + (b - y) * saturation;
        }
        if (name === 'sepia') {
          const nr = .393 * r + .769 * g + .189 * b;
          const ng = .349 * r + .686 * g + .168 * b;
          const nb = .272 * r + .534 * g + .131 * b;
          r += (nr - r) * amount; g += (ng - g) * amount; b += (nb - b) * amount;
        }
        r = clamp(r); g = clamp(g); b = clamp(b);
      }
      data[i] = r; data[i + 1] = g; data[i + 2] = b;
    }
    return imageData;
  }
  return {filter, apply};
});

;
/* Export decoding is isolated from preview images and owns its release handles. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FrameExportSource=api})(typeof window!=='undefined'?window:this,function(){
  async function load(photo,ports){
    let image;
    try{
      image=await ports.loadImage(photo.url);
      if(image.decode)await image.decode();
      if(!image.naturalWidth||!image.naturalHeight)throw Error('Empty decoded photo');
      const source=image;
      return {image:source,width:source.naturalWidth,height:source.naturalHeight,release:()=>source.removeAttribute('src')};
    }catch(error){
      image?.removeAttribute('src');
      if(typeof ports.createImageBitmap!=='function')throw error;
      // One independent decode of the original bytes. Never substitute a preview
      // or assume that an onload image is drawable after decode() rejected.
      const response=await ports.fetch(photo.url);
      if(!response.ok)throw Error('Original photo unavailable: '+photo.name,{cause:error});
      const bitmap=await ports.createImageBitmap(await response.blob());
      if(!bitmap.width||!bitmap.height){bitmap.close();throw Error('Empty decoded original: '+photo.name)}
      return {image:bitmap,width:bitmap.width,height:bitmap.height,release:()=>bitmap.close()};
    }
  }
  return {load};
});

;
/* Delivery errors do not discard already-rendered files. Cancellation is intentional. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FrameExportDelivery = api;
})(typeof window !== 'undefined' ? window : globalThis, () => {
  async function deliver(files, {share, download, recover, all, title}) {
    try {
      if (await share(files, title)) return 'shared';
    } catch (error) {
      if (error.name === 'AbortError') return 'cancelled';
      recover(files, all);
      return 'recovery';
    }
    await download(files, all);
    return 'downloaded';
  }
  return {deliver};
});

;
/* Portable originals + editor state, without base64 copies of large photos. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./project-state.js'):root.FrameProjectState);if(typeof module==='object'&&module.exports)module.exports=api;else root.FrameProjectFile=api})(typeof window==='undefined'?globalThis:window,state=>{
  const magic='FRAME_PROJECT_V1\n',encoder=new TextEncoder(),maxSize=250*1024*1024;
  const cleanPhoto=photo=>{const result={...photo};delete result.url;return result};
  function validate(project){
    if(!Array.isArray(project.photos)||!project.photos.length||project.photos.length>500||!Array.isArray(project.slides)||!project.slides.length||project.slides.length>500)throw Error('Invalid project');
    const ids=new Set(project.photos.map(p=>p.id));if(ids.size!==project.photos.length||project.photos.some(p=>typeof p.id!=='string'||!Number.isFinite(p.aspect)||p.aspect<=0))throw Error('Invalid photos');
    for(const slide of project.slides){
      if(!Array.isArray(slide.layers)||slide.layers.length>1000||typeof slide.bg!=='string')throw Error('Invalid page');
      for(const l of slide.layers){
        if(!['img','text','deco'].includes(l.type)||![l.x,l.y,l.w,l.z].every(n=>Number.isFinite(n)&&Math.abs(n)<1e6))throw Error('Invalid layer');
        if(l.type==='img'&&(!ids.has(l.photo?.id)||!Number.isFinite(l.h)||l.w<=0||l.h<=0))throw Error('Missing photo reference');
        if(l.type==='text'&&(typeof l.text!=='string'||!Number.isFinite(l.size)))throw Error('Invalid text');
      }
    }
  }
  function create(project,files){
    validate(project);if(files.length!==project.photos.length||files.some(f=>!f.size))throw Error('Missing originals');
    const saved=state.snapshot(project);saved.slides.forEach(sl=>sl.layers.forEach(l=>{if(l.type==='img')l.photo={id:l.photo.id}}));
    const manifest={version:1,state:saved,photos:project.photos.map(cleanPhoto),files:files.map(f=>({name:f.name,type:f.type,size:f.size}))};
    const json=encoder.encode(JSON.stringify(manifest)),size=new Uint8Array(4);new DataView(size.buffer).setUint32(0,json.length);
    const file=new File([magic,size,json,...files],'FRAME_proyecto.frame',{type:'application/octet-stream'});
    if(json.length>4*1024*1024||file.size>maxSize)throw Error('Project exceeds 250 MB');return file;
  }
  async function read(file){
    if(file.size>maxSize||file.size<magic.length+4)throw Error('Invalid project file');
    const prefix=await file.slice(0,magic.length+4).arrayBuffer();
    if(new TextDecoder().decode(prefix.slice(0,magic.length))!==magic)throw Error('Not a FRAME project');
    const length=new DataView(prefix).getUint32(magic.length);
    if(length>4*1024*1024||length<2||magic.length+4+length>file.size)throw Error('Invalid manifest');
    const manifest=JSON.parse(await file.slice(magic.length+4,magic.length+4+length).text());
    if(manifest.version!==1||!Array.isArray(manifest.files)||manifest.files.length!==manifest.photos?.length)throw Error('Unsupported project');
    const project={...state.snapshot(manifest.state),photos:manifest.photos};validate(project);
    let offset=magic.length+4+length;
    const files=manifest.files.map(f=>{
      if(!Number.isSafeInteger(f.size)||f.size<=0||offset+f.size>file.size||typeof f.name!=='string'||typeof f.type!=='string')throw Error('Invalid original');
      const original=new File([file.slice(offset,offset+f.size)],f.name,{type:f.type});offset+=f.size;return original;
    });
    if(offset!==file.size)throw Error('Unexpected project data');
    return {project,files};
  }
  return {create,read};
});

;
/* Album sequencing keeps covers, pinned pages and panorama seams intact. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FrameNarrative=api})(typeof window==='undefined'?globalThis:window,()=>{
  const directions={rhythm:{name:'Ritmo',description:'Apertura fuerte, alternancia de escenas y una pausa antes del cierre.',density:'balanced',vibe:'clean',purpose:'story'},calm:{name:'Calma',description:'Más aire, una foto protagonista y un recorrido suave de luz.',density:'airy',vibe:'soft',purpose:'story'},contrast:{name:'Contraste',description:'Contrapuntos de luz y páginas más densas para un recorrido enérgico.',density:'rich',vibe:'bold',purpose:'story'}};
  const metrics=sl=>{const photos=sl.layers.filter(l=>l.type==='img'&&!l.hidden).map(l=>l.photo);return {density:photos.length,light:photos.reduce((n,p)=>n+(Number(p.brightness)||128),0)/Math.max(1,photos.length)}};
  function sequence(slides,direction){
    if(!directions[direction])return slides;
    const result=[...slides],slots=[];
    for(let i=1;i<slides.length;i++)if(!slides[i].frameLocked&&!slides[i].layers.some(l=>l.type==='img'&&l.locked)&&!slides[i].storySpan)slots.push(i);
    const rows=slots.map(i=>({slide:slides[i],...metrics(slides[i])}));
    const ordered=[],closing=slots.at(-1)===slides.length-1?rows.splice(rows.map((r,i)=>({i,score:r.density*1000+Math.abs(r.light-128)})).sort((a,b)=>a.score-b.score)[0].i,1)[0]:null;
    if(direction==='calm')ordered.push(...rows.sort((a,b)=>a.light-b.light||a.density-b.density));
    else{
      rows.sort((a,b)=>direction==='contrast'?a.light-b.light:a.density-b.density||a.light-b.light);
      while(rows.length){ordered.push(rows.pop());if(rows.length)ordered.push(rows.shift())}
    }
    if(closing)ordered.push(closing);
    slots.forEach((index,i)=>result[index]=ordered[i].slide);
    return result.map((sl,i)=>({...sl,frameNarrativeRole:i===0?'Apertura':i===result.length-1?'Cierre':i===Math.floor(result.length/2)?'Pausa':'Ritmo'}));
  }
  return {directions,sequence};
});

;

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const SAVE_KEY='frame_director_project_v1';
const FONTS=[['sf','Sans'],['serif','Editorial'],['mono','Mono'],['display','Display'],['rounded','Rounded'],['condensed','Condensed']];
const PLACEHOLDERS=['TITLE','AUG 2026','WEEKEND','NIGHT FILES','MOMENTS','VOL. 01','CITY NOTES','MEMORIES','LATE SUMMER','LOCATION'];
let S={photos:[],slides:[],currentSlide:0,selected:null,selectedType:null,history:[],future:[],randomMode:'all',showSafe:false,finish:'clean',photoEditMode:'crop'};
const uid=()=>Math.random().toString(36).slice(2,10), rnd=(a,b)=>a+Math.random()*(b-a), ri=(a,b)=>Math.floor(rnd(a,b+1)), pick=a=>a[ri(0,a.length-1)], clone=o=>JSON.parse(JSON.stringify(o));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1450)}
function ff(id){return id==='serif'?'Georgia,Times,serif':id==='mono'?'ui-monospace,SFMono-Regular,Menlo,monospace':id==='display'?'Impact,Arial Black,sans-serif':id==='rounded'?'Arial Rounded MT Bold,-apple-system,sans-serif':id==='condensed'?'Arial Narrow,Helvetica Neue Condensed,sans-serif':'-apple-system,BlinkMacSystemFont,Arial,sans-serif'}
function imgSize(){return FrameFormats.dimensions(S.frameFormat)}
function framePreviewWidth(){const top=($('#canvasWrap')?.getBoundingClientRect().top||0)+(window.scrollY||0);return Math.min(innerWidth-36,380,Math.max(180,innerHeight-top-234)*(imgSize()[0]/imgSize()[1]))}
function selectedSlide(){return S.slides[S.currentSlide]}
function currentLayer(){return selectedSlide()?.layers.find(l=>l.id===S.selected)}
function pushHistory(){S.history.push(FrameProjectState.snapshot(S));if(S.history.length>40)S.history.shift();S.future=[];updateUndo()}
function applySnap(x){FrameProjectState.apply(S,x)}
function undo(){if(!S.history.length)return;S.future.push(FrameProjectState.snapshot(S));applySnap(S.history.pop());renderAll()}
function redo(){if(!S.future.length)return;S.history.push(FrameProjectState.snapshot(S));applySnap(S.future.pop());renderAll()}
function updateUndo(){$('#undoBtn').style.display=$('#redoBtn').style.display=S.slides.length?'block':'none';$('#undoBtn').disabled=!S.history.length;$('#redoBtn').disabled=!S.future.length}
function saveProject({allowImport=false}={}){if(S.storageReady===false||(window.framePhotoImport?.active&&!allowImport))return false;let saved=false;try{localStorage.setItem(SAVE_KEY,JSON.stringify({...S,history:[],future:[]}));saved=true}catch(error){S.storageReady=false;console.warn('Project storage unavailable',error)}FrameLifecycle.emit('afterSave',S,saved);return saved}
function loadProject(){try{const raw=localStorage.getItem(SAVE_KEY);if(!raw)return false;Object.assign(S,JSON.parse(raw));return true}catch(e){return false}}
function luma([r,g,b]){return .2126*r+.7152*g+.0722*b}
function contrastText(rgb){return luma(rgb)>150?'#111111':'#ffffff'}
function avg(a){return Math.round(a.reduce((s,x)=>s+x,0)/Math.max(1,a.length))}
function hslToRgb(h,s,l){let c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r=0,g=0,b=0;if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}return [Math.round((r+m)*255),Math.round((g+m)*255),Math.round((b+m)*255)]}
function rgbToCss(rgb){return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`}
function palFromPhoto(meta){if(meta.dominantColors?.length){const colors=meta.dominantColors.map(c=>c.rgb);return Array.from({length:Math.max(5,colors.length)},(_,i)=>colors[i%colors.length])}const base=meta.avg;const dark=[Math.max(0,base[0]-90),Math.max(0,base[1]-90),Math.max(0,base[2]-90)];const light=[Math.min(255,base[0]+95),Math.min(255,base[1]+95),Math.min(255,base[2]+95)];const hue=((Math.atan2(base[1]-128,base[0]-128)*180/Math.PI)+360)%360;const accent1=hslToRgb((hue+40)%360,.8,.58), accent2=hslToRgb((hue+200)%360,.75,.62);const bright=luma(base);return bright>128?[light,dark,accent1,accent2]:[dark,light,accent1,accent2]}
async function loadImage(url){return await new Promise((res,rej)=>{const i=new Image();const timer=setTimeout(()=>{i.onload=i.onerror=null;i.src='';rej(new Error('Image decode timed out'))},15000);i.onload=()=>{clearTimeout(timer);res(i)};i.onerror=e=>{clearTimeout(timer);rej(e)};i.src=url})}
async function analyzePhoto(photo){const img=await loadImage(photo.url);const c=document.createElement('canvas');const w=42,h=42;c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,h);const d=x.getImageData(0,0,w,h).data;let rs=[],gs=[],bs=[], brightness=[], grid=Array(9).fill(0), n=0;for(let yy=0;yy<h;yy++){for(let xx=0;xx<w;xx++){const i=(yy*w+xx)*4,r=d[i],g=d[i+1],b=d[i+2];rs.push(r);gs.push(g);bs.push(b);const br=(r+g+b)/3;brightness.push(br);const cell=Math.floor(yy/(h/3))*3+Math.floor(xx/(w/3));grid[cell]+=Math.abs(br-(brightness[brightness.length-2]||br));n++;}}
let lapEnergy=0;for(let yy=1;yy<h-1;yy++)for(let xx=1;xx<w-1;xx++){const i=yy*w+xx;const lap=4*brightness[i]-brightness[i-1]-brightness[i+1]-brightness[i-w]-brightness[i+w];lapEnergy+=lap*lap}const sharpness=lapEnergy/((w-2)*(h-2));
const avgRgb=[avg(rs),avg(gs),avg(bs)], mean=avg(brightness), variance=brightness.reduce((s,v)=>s+(v-mean)*(v-mean),0)/brightness.length;const centerWeight=variance + (Math.abs(img.width/img.height-1)<.4?20:0) + Math.min(img.width,img.height)/80;return {...photo,w:img.width,h:img.height,aspect:img.width/img.height,avg:avgRgb,brightness:mean,variance,grid,palette:palFromPhoto({avg:avgRgb}),score:centerWeight,sharpness,dominantColors:FramePhotoColors.extract(d)};}
function bestTextPos(meta,boxW,boxH){const cellSize=[(340-boxW-28)/2,(425-boxH-28)/2];let best=0, min=1e12; meta.grid.forEach((v,i)=>{if(v<min){min=v;best=i}}); const col=best%3,row=Math.floor(best/3); const x=14+col*((340-boxW-28)/2); const y=18+row*((425-boxH-36)/2); return {x:Math.max(12,Math.min(340-boxW-12,x)),y:Math.max(16,Math.min(425-boxH-16,y))};}
function makeImg(photo,x,y,w,h,opt={}){return {id:uid(),type:'img',photo,x,y,w,h,z:10,rot:opt.rot??rnd(-6,6),zoom:opt.zoom??1,offX:opt.offX??0,offY:opt.offY??0,hidden:false,locked:false,moveMode:'crop'}}
function makeText(text,x,y,w,size,color,font,weight,rot=0){return {id:uid(),type:'text',text,x,y,w,size,color,font,weight,rot,z:40,hidden:false,locked:false}}
function makeDeco(kind,x,y,w,h,color,rot=0){return {id:uid(),type:'deco',kind,x,y,w,h,color,rot,z:20,hidden:false,locked:true}}
function heroPhoto(){return [...S.photos].sort((a,b)=>b.score-a.score)[0]||S.photos[0]}
// The import controller and remix buttons share the same storyboard owner.
function buildSlides(){return window.FRAME_generateStory()}
function renderAll(){FrameLifecycle.emit('beforeRender',S);if(window.FramePhotoLocation&&window.FrameTemplateEngine)FramePhotoLocation.decorate(S.slides,S.frameLocation,FrameTemplateEngine.captionInk);renderStats();renderToolbar();renderStage();renderFilmstrip();updateUndo();renderSheets();FrameLifecycle.emit('afterRender',S);saveProject()}
function renderStats(){$('#stats').textContent=`${S.photos.length} fotos · ${S.slides.length} páginas`;$('#modeLabel').textContent=`${S.finish} · ${S.randomMode}`;$('#slideCountRange').value=S.slides.length}
function renderToolbar(){$$('#controlBar [data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===S.randomMode));$('#safeBtn').classList.toggle('on',S.showSafe);$$('#finishRow .choice').forEach(b=>{const selected=b.dataset.finish===S.finish;b.classList.toggle('on',selected);b.setAttribute('aria-pressed',String(selected))});$('#finishIntensity').value=S.finishIntensity??100;$('#finishIntensity').disabled=S.finish==='clean';$('#finishIntensityValue').textContent=(S.finishIntensity??100)+'%'}
function renderStage(){const [W,H]=imgSize(), sw=framePreviewWidth(), sc=sw/W; const stage=$('#stage'); stage.innerHTML=''; S.slides.forEach((sl,si)=>{const d=document.createElement('div'); d.className='slide'+(S.showSafe?' showSafe':''); d.dataset.slide=si; d.dataset.layout=sl.frameLayout||''; d.dataset.family=sl.frameFamily||''; d.style.width=sw+'px';d.style.height=sw*H/W+'px';d.style.background=sl.bg; d.style.filter=finishFilter(); sl.layers.sort((a,b)=>a.z-b.z).forEach(l=>{if(l.hidden)return; if(l.type==='img'){const {box,im:img}=FrameCrop.imageElement(l,l.w*sc,l.h*sc);img.className='frameLayer imgLayer'+(S.selected===l.id?' sel':'');img.dataset.id=l.id;img.dataset.photoId=l.photo.id;img.dataset.slide=si;img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Reencuadrar '+l.photo.name);box.style.left=l.x*sc+'px';box.style.top=l.y*sc+'px';box.style.zIndex=l.z;d.appendChild(box);} else if(l.type==='text'){const t=document.createElement('div'); t.className='textLayer'+(l.frameLocation?' locationLabel':'')+(S.selected===l.id?' sel':''); t.dataset.id=l.id; t.dataset.slide=si; t.textContent=l.text;if(!l.locked){t.tabIndex=0;t.setAttribute('role','button');t.setAttribute('aria-label','Editar texto: '+l.text)} t.style.left=(l.x*sc)+'px'; t.style.top=(l.y*sc)+'px'; t.style.width=(l.w*sc)+'px'; t.style.fontSize=(l.size*sc)+'px'; t.style.color=l.color; t.style.fontFamily=ff(l.font); t.style.fontWeight=l.weight; t.style.transform=`rotate(${l.rot}deg)`; t.style.zIndex=l.z; d.appendChild(t);} else {const e=document.createElement('div'); e.className='decoLayer'; e.style.left=(l.x*sc)+'px'; e.style.top=(l.y*sc)+'px'; e.style.width=(l.w*sc)+'px'; e.style.height=(l.h*sc)+'px'; e.style.background=l.color;if(l.frameCut)e.style.clipPath=FrameCuts.css(l.frameCut); e.style.zIndex=l.z; e.style.transform=`rotate(${l.rot}deg)`; e.style.borderRadius=l.kind==='circle'?'50%':(l.kind==='line'?'999px':l.kind==='frame'?'0':'10px'); d.appendChild(e);}}); const safe=document.createElement('div'); safe.className='safe'; const num=document.createElement('div'); num.className='slideNo'; num.textContent=String(si+1).padStart(2,'0'); const badge=document.createElement('button'); badge.className='badge'; badge.textContent=sl.favorite?'★':'☆'; badge.onclick=(e)=>{e.stopPropagation();pushHistory();sl.favorite=!sl.favorite;renderAll()}; d.appendChild(safe); d.appendChild(num);const pin=document.createElement('button');pin.className='pagePin';pin.textContent=sl.frameLocked?'Fijada':'Fijar';pin.setAttribute('aria-label',(sl.frameLocked?'Liberar':'Fijar')+' página '+(si+1));pin.setAttribute('aria-pressed',String(!!sl.frameLocked));pin.onclick=e=>{e.stopPropagation();window.FRAME_togglePageLock(si)};const shell=document.createElement('div');shell.className='pageShell';shell.style.width=sw+'px';const controls=document.createElement('div');controls.className='pageControls';const pageName=document.createElement('span');pageName.textContent='Página '+(si+1)+(sl.frameNarrativeRole?' · '+sl.frameNarrativeRole:'');badge.setAttribute('aria-label',(sl.favorite?'Quitar de favoritos':'Marcar favorita')+' página '+(si+1));controls.append(pageName,pin,badge);shell.append(controls,d);stage.appendChild(shell);}); const wrap=$('#canvasWrap');stage.style.paddingRight=Math.max(0,wrap.clientWidth-32-sw)+'px';alignStage();bindStageScroll(); bindObjects()}
function finishFilter(){return FrameFinish.filter(S.finish,S.finishIntensity??100)}
function renderFilmstrip(){
 const fs=$('#filmstrip');fs.innerHTML='';
 S.slides.forEach((sl,i)=>{
  const b=document.createElement('button');b.className='thumb'+(i===S.currentSlide?' on':'');b.setAttribute('aria-label','Página '+(i+1)+(sl.frameLocked?' · fijada':''));
  const mini=document.createElement('div');mini.className='miniPage';mini.style.cssText='position:absolute;inset:0;overflow:hidden;background:'+sl.bg;mini.style.filter=finishFilter();
  const [W,H]=FrameFormats.dimensions(sl.frameFormat||S.frameFormat),sc=Math.min(64/W,92/H);b.style.width=W*sc+'px';b.style.height=H*sc+'px';
  for(const l of [...sl.layers].filter(l=>!l.hidden).sort((a,b)=>a.z-b.z)){
   let el;
   if(l.type==='img'){el=FrameCrop.imageElement(l,l.w*sc,l.h*sc).box;el.classList.add('miniPhoto')}
   else {el=document.createElement('div');el.style.position='absolute';el.style.width=l.w*sc+'px';el.style.transform='rotate('+(l.rot||0)+'deg)';
    if(l.type==='text'){el.textContent=l.text;Object.assign(el.style,{fontFamily:ff(l.font),fontSize:l.size*sc+'px',fontWeight:l.weight,color:l.color,whiteSpace:'pre-wrap',lineHeight:'.9'})}
    else {el.style.height=l.h*sc+'px';el.style.background=l.color;if(l.frameCut)el.style.clipPath=FrameCuts.css(l.frameCut);el.style.borderRadius=l.kind==='circle'?'50%':'0'}
   }
   el.style.left=l.x*sc+'px';el.style.top=l.y*sc+'px';el.style.zIndex=l.z;mini.append(el);
  }
  b.append(mini);const n=document.createElement('div');n.className='thumbnum';n.textContent=(sl.frameLocked?'• ':'')+(i+1);b.append(n);b.onclick=()=>goToSlide(i);fs.append(b);
 });const active=fs.children[S.currentSlide];if(active){if(active.offsetLeft<fs.scrollLeft+12)fs.scrollLeft=active.offsetLeft-12;else if(active.offsetLeft+active.offsetWidth>fs.scrollLeft+fs.clientWidth-12)fs.scrollLeft=active.offsetLeft+active.offsetWidth-fs.clientWidth+12}enableThumbDrag();document.dispatchEvent(new CustomEvent('frame:page-change',{detail:{index:S.currentSlide}}))
}
// A thumbnail/cell chooses one page atomically. Animated intermediate scroll positions
// must never replace that choice (WebKit dispatches them after the click handler).
function alignStage(){const wrap=$('#canvasWrap'),step=($('#stage .pageShell')?.getBoundingClientRect().width||framePreviewWidth())+12;wrap.scrollLeft=(S.currentSlide||0)*step}
function goToSlide(i){S.currentSlide=Math.max(0,Math.min(S.slides.length-1,i));S.selected=null;S.selectedType=null;alignStage();renderFilmstrip();renderSheets();saveProject()}
function bindStageScroll(){const wrap=$('#canvasWrap');wrap.onscroll=()=>{const step=($('#stage .pageShell')?.getBoundingClientRect().width||framePreviewWidth())+12;const i=Math.max(0,Math.min(S.slides.length-1,Math.round(wrap.scrollLeft/step)));if(i!==S.currentSlide){S.currentSlide=i;S.selected=null;S.selectedType=null;renderFilmstrip();renderSheets()}}}
function openSheet(id){closeSheets(); $(id).classList.add('on')} function closeSheets(){$$('.sheet').forEach(s=>s.classList.remove('on'))} $$('.closeSheet').forEach(b=>b.onclick=closeSheets)
function renderSheets(){renderTextSheet(); renderPhotoSheet(); renderSlideSheet()}
function renderTextSheet(){const l=currentLayer(); if(!l||l.type!=='text') return; $('#textInput').value=l.text; $('#sizeRange').value=l.size; $('#fontRow').innerHTML=FONTS.map(([id,n])=>`<button class="choice ${l.font===id?'on':''}" data-font="${id}">${n}</button>`).join(''); $$('#weightRow .choice').forEach(b=>b.classList.toggle('on',+b.dataset.weight===l.weight)); const colors=[...new Set(selectedSlide().palette.map(rgbToCss))]; $('#colorRow').innerHTML=colors.map(c=>`<button class="dot ${l.color===c?'on':''}" data-color="${c}" style="background:${c}"></button>`).join(''); $('#lockTextBtn').textContent=l.locked?'Desbloquear':'Bloquear'; $('#toggleTextBtn').textContent=l.hidden?'Mostrar':'Ocultar'}
function renderPhotoSheet(){const l=currentLayer(); if(!l||l.type!=='img') return; $('#zoomRange').value=l.zoom; $('#lockPhotoBtn').textContent=l.locked?'Desbloquear':'Bloquear'; $('#togglePhotoBtn').textContent=l.hidden?'Mostrar':'Ocultar'; $('#moveModeBtn').classList.toggle('on',S.photoEditMode==='move'); $('#cropModeBtn').classList.toggle('on',S.photoEditMode==='crop'); $('#photoTray').innerHTML=S.photos.map(p=>`<img src="${p.url}" data-photoid="${p.id}">`).join(''); $$('#photoTray img').forEach(img=>img.onclick=()=>{window.FRAME_replacePhoto?.(S.photos.find(p=>p.id===img.dataset.photoid))})}
function renderSlideSheet(){$('#favoriteSlideBtn').textContent=selectedSlide()?.favorite?'Quitar favorito':'Favorito'}
function bindObjects(){ $$('.textLayer').forEach(el=>bindText(el)); $$('.imgLayer').forEach(el=>bindImg(el)); }
function bindText(el){ const slideI=+el.dataset.slide, id=el.dataset.id; let st={mode:null,sx:0,sy:0,bx:0,by:0,sd:0,sa:0,ss:0,sr:0}; el.onclick=()=>{S.currentSlide=slideI;S.selected=id;S.selectedType='text';renderStage();renderFilmstrip();renderTextSheet();openSheet('#textSheet')}; el.ondblclick=el.onclick; el.addEventListener('touchstart',e=>{const l=S.slides[slideI].layers.find(x=>x.id===id); if(!l||l.locked)return; S.currentSlide=slideI; S.selected=id; S.selectedType='text'; if(e.touches.length===1){st.mode='drag'; st.sx=e.touches[0].clientX; st.sy=e.touches[0].clientY; st.bx=l.x; st.by=l.y;} if(e.touches.length===2){const[a,b]=e.touches; st.mode='pinch'; st.sd=Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY); st.sa=Math.atan2(b.clientY-a.clientY,b.clientX-a.clientX); st.ss=l.size; st.sr=l.rot; st.bx=l.x; st.by=l.y; st.sx=(a.clientX+b.clientX)/2; st.sy=(a.clientY+b.clientY)/2;}},{passive:true}); el.addEventListener('touchmove',e=>{const l=S.slides[slideI].layers.find(x=>x.id===id); if(!l||l.locked)return; const sc=framePreviewWidth()/340; if(st.mode==='drag'&&e.touches.length===1){e.preventDefault(); l.x=st.bx+(e.touches[0].clientX-st.sx)/sc; l.y=st.by+(e.touches[0].clientY-st.sy)/sc; renderStage()} if((st.mode==='pinch'||e.touches.length===2)&&e.touches.length===2){e.preventDefault(); const[a,b]=e.touches, d=Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY), ang=Math.atan2(b.clientY-a.clientY,b.clientX-a.clientX); const midX=(a.clientX+b.clientX)/2, midY=(a.clientY+b.clientY)/2; l.size=Math.max(14,Math.min(160,st.ss*(d/st.sd))); l.rot=st.sr+((ang-st.sa)*180/Math.PI); l.x=st.bx+(midX-st.sx)/sc; l.y=st.by+(midY-st.sy)/sc; renderStage()}},{passive:false}); el.addEventListener('touchend',()=>saveProject()) }
function bindImg(el){ const slideI=+el.dataset.slide, id=el.dataset.id; let st={mode:null,sx:0,sy:0,bx:0,by:0,bmx:0,bmy:0,sd:0,sz:1}; el.onclick=()=>{S.currentSlide=slideI;S.selected=id;S.selectedType='img';renderStage();renderFilmstrip();renderPhotoSheet();openSheet('#photoSheet')}; el.ondblclick=()=>{const l=S.slides[slideI].layers.find(x=>x.id===id); if(!l)return; pushHistory(); l.zoom=1; l.offX=0; l.offY=0; renderAll(); toast('Reset foto')}; el.addEventListener('touchstart',e=>{const l=S.slides[slideI].layers.find(x=>x.id===id); if(!l||l.locked)return; S.currentSlide=slideI; S.selected=id; S.selectedType='img'; if(e.touches.length===1){st.mode='drag'; st.sx=e.touches[0].clientX; st.sy=e.touches[0].clientY; st.bx=l.offX; st.by=l.offY; st.bmx=l.x; st.bmy=l.y;} if(e.touches.length===2){const[a,b]=e.touches; st.mode='pinch'; st.sd=Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY); st.sz=l.zoom; st.bx=l.offX; st.by=l.offY; st.sx=(a.clientX+b.clientX)/2; st.sy=(a.clientY+b.clientY)/2; st.bmx=l.x; st.bmy=l.y;}},{passive:true}); el.addEventListener('touchmove',e=>{const l=S.slides[slideI].layers.find(x=>x.id===id); if(!l||l.locked)return; const sc=framePreviewWidth()/340; if(st.mode==='drag'&&e.touches.length===1){e.preventDefault(); const dx=e.touches[0].clientX-st.sx, dy=e.touches[0].clientY-st.sy; if(S.photoEditMode==='move'){l.x=st.bmx+dx/sc; l.y=st.bmy+dy/sc;} else {l.offX=Math.max(-48,Math.min(48,st.bx+dx*.12)); l.offY=Math.max(-48,Math.min(48,st.by+dy*.12));} renderStage()} if((st.mode==='pinch'||e.touches.length===2)&&e.touches.length===2){e.preventDefault(); const[a,b]=e.touches, dist=Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY), midX=(a.clientX+b.clientX)/2, midY=(a.clientY+b.clientY)/2; l.zoom=Math.max(1,Math.min(3,st.sz*(dist/st.sd))); if(S.photoEditMode==='move'){l.x=st.bmx+(midX-st.sx)/sc; l.y=st.bmy+(midY-st.sy)/sc;} else {l.offX=Math.max(-48,Math.min(48,st.bx+(midX-st.sx)*.12)); l.offY=Math.max(-48,Math.min(48,st.by+(midY-st.sy)*.12));} renderStage()}},{passive:false}); el.addEventListener('touchend',()=>saveProject()) }
function enableThumbDrag(){const thumbs=[...document.querySelectorAll('.thumb')]; thumbs.forEach((t,i)=>{t.dataset.index=i; let active=false,timer=null,sx=0,sy=0; t.addEventListener('touchstart',e=>{sx=e.touches[0].clientX; sy=e.touches[0].clientY; timer=setTimeout(()=>{active=true; t.style.transform='scale(1.06)'; if(navigator.vibrate)navigator.vibrate(10)},260)},{passive:true}); t.addEventListener('touchmove',e=>{if(!active){ if(Math.hypot(e.touches[0].clientX-sx,e.touches[0].clientY-sy)>12) clearTimeout(timer); return;} e.preventDefault(); const hit=document.elementFromPoint(e.touches[0].clientX,e.touches[0].clientY)?.closest?.('.thumb'); if(hit&&hit!==t){const a=+t.dataset.index,b=+hit.dataset.index;if(Number.isFinite(a)&&Number.isFinite(b)&&a!==b){window.FRAME_movePageTo?.(a,b);active=false;clearTimeout(timer);}}},{passive:false}); t.addEventListener('touchend',()=>{clearTimeout(timer); if(active){active=false;t.style.transform='';saveProject();}})})}
$('#textInput').oninput=e=>{const l=currentLayer(); if(l){l.text=e.target.value; renderStage(); saveProject()}}; $('#sizeRange').oninput=e=>{const l=currentLayer(); if(l){l.size=+e.target.value; renderStage(); saveProject()}}; $('#fontRow').onclick=e=>{const b=e.target.closest('.choice'),l=currentLayer(); if(!b||!l)return; pushHistory(); l.font=b.dataset.font; renderTextSheet(); renderStage()}; $('#weightRow').onclick=e=>{const b=e.target.closest('.choice'),l=currentLayer(); if(!b||!l)return; pushHistory(); l.weight=+b.dataset.weight; renderTextSheet(); renderStage()}; $('#colorRow').onclick=e=>{const b=e.target.closest('.dot'),l=currentLayer(); if(!b||!l)return; pushHistory(); l.color=b.dataset.color; renderTextSheet(); renderStage()}; $('#toggleTextBtn').onclick=()=>{const l=currentLayer(); if(!l)return; pushHistory(); l.hidden=!l.hidden; renderAll()}; $('#lockTextBtn').onclick=()=>{const l=currentLayer(); if(!l)return; pushHistory(); l.locked=!l.locked; renderAll()}; $('#deleteTextBtn').onclick=()=>{const sl=selectedSlide(); if(!sl)return; pushHistory(); sl.layers=sl.layers.filter(l=>l.id!==S.selected); S.selected=null; closeSheets(); renderAll()};
$('#zoomRange').oninput=e=>{const l=currentLayer(); if(l){l.zoom=+e.target.value; renderStage(); saveProject()}}; $('#moveModeBtn').onclick=()=>{S.photoEditMode='move'; renderPhotoSheet()}; $('#cropModeBtn').onclick=()=>{S.photoEditMode='crop'; renderPhotoSheet()}; $('#centerPhotoBtn').onclick=()=>{const l=currentLayer(); if(!l)return; pushHistory(); l.offX=0;l.offY=0; renderStage(); saveProject()}; $('#togglePhotoBtn').onclick=()=>{const l=currentLayer(); if(!l)return; pushHistory(); l.hidden=!l.hidden; renderAll()}; $('#lockPhotoBtn').onclick=()=>{const l=currentLayer(); if(!l)return; pushHistory(); l.locked=!l.locked; renderAll()}; $('#deletePhotoBtn').onclick=()=>{const sl=selectedSlide(); if(!sl)return; pushHistory(); sl.layers=sl.layers.filter(l=>l.id!==S.selected); S.selected=null; closeSheets(); renderAll()};
$('#textBtn').onclick=()=>{if(!S.slides.length)return; pushHistory(); const [W,H]=imgSize(); const sl=selectedSlide(); const t=makeText(pick(PLACEHOLDERS),rnd(16,120),rnd(30,H-100),rnd(120,250),rnd(24,56),pick(sl.palette.map(rgbToCss)),pick(FONTS)[0],pick([400,700,900])); sl.layers.push(t); S.selected=t.id; S.selectedType='text'; renderAll(); openSheet('#textSheet')}; $('#photoBtn').onclick=()=>{const l=currentLayer(); if(l&&l.type==='img')openSheet('#photoSheet'); else toast('Toca una foto')}; $('#slideBtn').onclick=()=>openSheet('#slideSheet'); $('#exportBtn').onclick=()=>openSheet('#exportSheet'); $('#finishBtn').onclick=()=>openSheet('#finishSheet'); $('#undoBtn').onclick=undo; $('#redoBtn').onclick=redo; $('#newBtn').onclick=()=>window.FRAME_newProject?.();
$('#controlBar').onclick=e=>{const b=e.target.closest('[data-mode]'); if(!b)return; S.randomMode=b.dataset.mode; renderToolbar(); saveProject()}; $('#directorBtn').onclick=()=>{pushHistory(); buildSlides(); renderAll(); toast('Director mode')}; $('#safeBtn').onclick=()=>{S.showSafe=!S.showSafe; renderAll()}; $('#slidesBtn').onclick=()=>openSheet('#slideSheet'); $('#randomBtn').onclick=()=>{if(!S.slides.length)return; pushHistory(); if(S.randomMode==='all'||S.randomMode==='layout'){buildSlides()} else if(S.randomMode==='color'){S.slides.forEach(sl=>{const p=sl.layers.find(l=>l.type==='img')?.photo||heroPhoto(); const pal=palFromPhoto(p); sl.palette=pal; sl.bg=rgbToCss(pal[0]); const ink=contrastText(pal[0]); sl.layers.forEach(l=>{if(l.type==='text'&&!l.locked)l.color=Math.random()<.7?ink:rgbToCss(pick(pal.slice(2))); if(l.type==='deco')l.color=rgbToCss(pick(pal.slice(2)));})})} else if(S.randomMode==='type'){S.slides.forEach(sl=>sl.layers.forEach(l=>{if(l.type==='text'&&!l.locked){l.font=pick(FONTS)[0]; l.weight=pick([400,700,900]); l.size=rnd(16,62); l.rot=rnd(-8,8)}}))} renderAll(); toast('Random listo')};
$('#prevSlideBtn').onclick=()=>moveSlide(-1); $('#nextSlideBtn').onclick=()=>moveSlide(1); function moveSlide(dir){const i=S.currentSlide,j=i+dir;if(j<0||j>=S.slides.length)return; pushHistory(); [S.slides[i],S.slides[j]]=[S.slides[j],S.slides[i]]; S.currentSlide=j; renderAll()}
$('#dupSlideBtn').onclick=()=>{if(S.slides.length>=12)return toast('Máximo 12 slides'); pushHistory(); const c=clone(selectedSlide()); c.id=uid(); c.layers.forEach(l=>l.id=uid()); S.slides.splice(S.currentSlide+1,0,c); S.currentSlide++; renderAll()}; $('#delSlideBtn').onclick=()=>{if(S.slides.length<=1)return toast('No puedes borrar el último'); pushHistory(); S.slides.splice(S.currentSlide,1); S.currentSlide=Math.max(0,S.currentSlide-1); renderAll()}; $('#remixSlideBtn').onclick=()=>{pushHistory(); const old=S.slides[S.currentSlide].favorite; const cache=S.slides.length; const prevPhotos=S.photos; S.slides[S.currentSlide]=(()=>{let cur=S.slides; buildSlides(); let sl=S.slides[0]; S.slides=cur; return sl})(); S.slides[S.currentSlide].favorite=old; renderAll(); toast('Slide rehecho')}; $('#favoriteSlideBtn').onclick=()=>{pushHistory(); selectedSlide().favorite=!selectedSlide().favorite; renderAll()}; $('#slideCountRange').oninput=e=>{const val=+e.target.value; if(val===S.slides.length)return; pushHistory(); while(S.slides.length<val){buildSlides(); if(S.slides.length>0) S.slides.push(clone(S.slides[0]));} while(S.slides.length>val)S.slides.pop(); renderAll()};
$('#finishRow').onclick=e=>{const b=e.target.closest('[data-finish]'); if(!b||S.finish===b.dataset.finish)return;pushHistory(); S.finish=b.dataset.finish;S.finishIntensity=['vintage_matte','espresso','olive','blue_hour','nostalgic_90s'].includes(S.finish)?60:100; renderAll()};
$('#finishIntensity').oninput=e=>{$('#finishIntensityValue').textContent=e.target.value+'%';const filter=FrameFinish.filter(S.finish,+e.target.value);$$('#stage .slide,.miniPage').forEach(el=>el.style.filter=filter)};
$('#finishIntensity').onchange=e=>{if(+e.target.value===(S.finishIntensity??100))return;pushHistory();S.finishIntensity=+e.target.value;renderAll()};
// Export one page at a time. Explicitly release backing stores instead of
// depending on WebKit's garbage collector between pages / repeated exports.
let exportRenderQueue=Promise.resolve();
function renderSlideToFile(i, slide={...clone(S.slides[i]),frameFormat:S.slides[i]?.frameFormat||S.frameFormat}, finish=S.finish, intensity=S.finishIntensity??100){
  const run=exportRenderQueue.then(()=>renderExportPage(i,slide,finish,intensity));
  exportRenderQueue=run.catch(()=>{});return run;
}
async function renderExportPage(i,sl,finish,intensity){
  if(!sl)throw new Error('Missing export page');
  const size=FrameFormats.get(sl.frameFormat||S.frameFormat),W=size.width,H=size.height,sc=W/340,cv=document.createElement('canvas');
  cv.width=W;cv.height=H;
  try{
    const x=cv.getContext('2d',{willReadFrequently:true});
    if(!x)throw new Error('Export canvas unavailable');
    x.fillStyle=sl.bg;x.fillRect(0,0,W,H);
    for(const l of [...sl.layers].filter(l=>!l.hidden).sort((a,b)=>a.z-b.z)){
      if(l.type==='img'){
        const source=await FrameExportSource.load(l.photo,{loadImage,fetch:url=>fetch(url),createImageBitmap:typeof createImageBitmap==='function'?blob=>createImageBitmap(blob):null}),im=source.image;
        try{
          x.save();
          try{
            x.translate((l.x+l.w/2)*sc,(l.y+l.h/2)*sc);x.rotate((l.rot||0)*Math.PI/180);
            FrameCuts.path(x,l.frameCut,-l.w*sc/2,-l.h*sc/2,l.w*sc,l.h*sc);x.clip();
            const g=FrameCrop.geometry(l,l.w*sc,l.h*sc);
            if(![g.x,g.y,g.w,g.h].every(Number.isFinite)||g.w<=0||g.h<=0)throw new Error('Invalid photo crop');
            // Clip in source coordinates too: never ask Safari to rasterize an
            // enormous zoomed original outside the visible photographic frame.
            const left=Math.max(0,g.x),top=Math.max(0,g.y),right=Math.min(l.w*sc,g.x+g.w),bottom=Math.min(l.h*sc,g.y+g.h);
            if(right>left&&bottom>top)x.drawImage(im,(left-g.x)/g.w*source.width,(top-g.y)/g.h*source.height,(right-left)/g.w*source.width,(bottom-top)/g.h*source.height,-l.w*sc/2+left,-l.h*sc/2+top,right-left,bottom-top);
          }finally{x.restore()}
          // Flush the draw before releasing its decoded source.
          x.getImageData(0,0,1,1);
        }finally{source.release()}
        if(l.frameBorder){x.save();x.translate((l.x+l.w/2)*sc,(l.y+l.h/2)*sc);x.rotate((l.rot||0)*Math.PI/180);x.strokeStyle=l.frameBorderColor||'#202020';x.lineWidth=l.frameBorder*sc;x.strokeRect(-l.w*sc/2,-l.h*sc/2,l.w*sc,l.h*sc);x.restore()}
      }
      if(l.type==='text'){
      x.save();x.translate(l.x*sc,l.y*sc);x.rotate((l.rot||0)*Math.PI/180);x.fillStyle=l.color;x.font=`${l.weight} ${Math.round(l.size*sc)}px ${ff(l.font)}`;x.textBaseline='top';
      if(l.frameCaption||l.frameLocation)l.text.split('\n').forEach((line,j)=>x.fillText(line,0,j*l.size*sc*.9));else wrapText(x,l.text,0,0,l.w*sc,l.size*sc*.9);x.restore();
      }
      if(l.type==='deco'){x.save();x.translate((l.x+l.w/2)*sc,(l.y+l.h/2)*sc);x.rotate((l.rot||0)*Math.PI/180);x.fillStyle=l.color;if(l.kind==='circle'){x.beginPath();x.ellipse(0,0,l.w*sc/2,l.h*sc/2,0,0,Math.PI*2);x.fill()}else if(l.frameCut){FrameCuts.path(x,l.frameCut,-l.w*sc/2,-l.h*sc/2,l.w*sc,l.h*sc);x.fill()}else{x.fillRect(-l.w*sc/2,-l.h*sc/2,l.w*sc,l.h*sc)}x.restore()}
    }
    if(finish!=='clean')x.putImageData(FrameFinish.apply(x.getImageData(0,0,W,H),finish,intensity),0,0);
    if(x.isContextLost?.())throw new Error('Export canvas lost');
    const blob=await new Promise((resolve,reject)=>cv.toBlob(b=>b?.size?resolve(b):reject(new Error('Empty PNG export')),'image/png'));
    if(x.isContextLost?.())throw new Error('Export canvas lost');
    return new File([blob],`FRAME_${String(i+1).padStart(2,'0')}.png`,{type:'image/png'});
  }finally{cv.width=0;cv.height=0}
}
function wrapText(ctx,t,x,y,w,lh){const words=t.split(' '); let line=''; for(const q of words){const test=line+q+' '; if(ctx.measureText(test).width>w&&line){ctx.fillText(line,x,y); line=q+' '; y+=lh}else line=test} ctx.fillText(line,x,y)}
function crcTable(){let t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t} const CT=crcTable(); function crc32(u){let c=0xffffffff; for(let i=0;i<u.length;i++) c=CT[(c^u[i])&255]^(c>>>8); return(c^0xffffffff)>>>0} function u16(v){return new Uint8Array([v&255,(v>>>8)&255])} function u32(v){return new Uint8Array([v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255])} function cat(ps){let n=ps.reduce((s,p)=>s+p.length,0),o=new Uint8Array(n),pos=0; for(const p of ps){o.set(p,pos); pos+=p.length} return o}
async function zipFiles(files){let locals=[],centrals=[],offset=0,enc=new TextEncoder(); for(const f of files){const name=enc.encode(f.name), data=new Uint8Array(await f.arrayBuffer()), crc=crc32(data); const local=cat([u32(0x04034b50),u16(20),u16(0),u16(0),u16(0),u16(0),u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0),name,data]); locals.push(local); const cen=cat([u32(0x02014b50),u16(20),u16(20),u16(0),u16(0),u16(0),u16(0),u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset),name]); centrals.push(cen); offset+=local.length} const central=cat(centrals), end=cat([u32(0x06054b50),u16(0),u16(0),u16(files.length),u16(files.length),u32(central.length),u32(offset),u16(0)]); return new Blob([...locals,central,end],{type:'application/zip'})}
async function shareFiles(files,title){if(navigator.share && (!navigator.canShare || navigator.canShare({files}))) {await navigator.share({files,title}); return true} return false}
let exportBusy=false;
function downloadExport(blob,name){
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
  // Keep the URL alive while Safari hands the download to the OS.
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
let preparedExport=null;
function clearPreparedExport(){preparedExport=null;$('#exportRecovery').hidden=true}
async function downloadPrepared(files,all){if(all)downloadExport(await zipFiles(files),'FRAME_export.zip');else downloadExport(files[0],files[0].name)}
function offerExportDownload(files,all){preparedExport={files,all};$('#exportRecovery').hidden=false;openSheet('#exportSheet')}
$('#downloadPreparedBtn').onclick=async()=>{
  if(!preparedExport)return;const button=$('#downloadPreparedBtn');button.disabled=true;
  try{await downloadPrepared(preparedExport.files,preparedExport.all);clearPreparedExport();closeSheets();toast('Archivos descargados')}
  catch(error){console.warn('Download failed',error);toast('No pude descargar. Puedes intentar de nuevo.')}
  finally{button.disabled=false}
};
async function exportPages(all){
  if(exportBusy||window.framePhotoImport?.active||!S.slides.length)return;
  exportBusy=true;clearPreparedExport();
  const buttons=[$('#exportCurrentBtn'),$('#exportAllBtn'),$('#fastExport')].filter(Boolean),loading=$('#loading');
  buttons.forEach(b=>b.disabled=true);closeSheets();
  const pages=all?S.slides.map((sl,i)=>({i,sl:clone(sl)})):[{i:S.currentSlide,sl:clone(S.slides[S.currentSlide])}],finish=S.finish,intensity=S.finishIntensity??100;
  try{
    loading.classList.add('on');loading.querySelector('span').textContent='Conservando tus fotos y encuadres';
    const files=[];
    for(const [n,page] of pages.entries()){
      loading.querySelector('b').textContent=`Exportando ${n+1} de ${pages.length}…`;
      await new Promise(resolve=>setTimeout(resolve,0));
      files.push(await renderSlideToFile(page.i,page.sl,finish,intensity));
    }
    loading.classList.remove('on');
    await FrameExportDelivery.deliver(files,{share:shareFiles,download:downloadPrepared,recover:offerExportDownload,all,title:all?'FRAME carrusel':'FRAME slide'});
  }catch(e){if(e.name!=='AbortError'){console.warn('FRAME export failed',e);toast('No se pudo completar la exportación. Tus fotos se conservan.')}}
  finally{loading.classList.remove('on');buttons.forEach(b=>b.disabled=false);exportBusy=false}
}
$('#exportCurrentBtn').onclick=()=>exportPages(false);$('#exportAllBtn').onclick=()=>exportPages(true);
try{$('#resumeBtn').style.display=localStorage.getItem(SAVE_KEY)?'block':'none'}catch(e){$('#resumeBtn').style.display='none'}

;
window.FRAME_TEMPLATE_CATALOG={"schemaVersion":1,"status":"runtime","researchedAt":"2026-09-14","referenceCommit":"dc04e1ef7b8d86cc2bda734d7a028dce305e8ff4","coordinateSystem":{"units":"fractions_of_each_page","origin":"top_left","canvasAspect":[4,5],"slots":"unrotated_image_rectangles","rotation":"degrees_about_center; validate_bounds_after_rotation","sourceSlice":"normalized_region_of_one_shared_composite_crop; continuous variants reuse a single photo intentionally"},"sources":{"user_reference":{"type":"user_supplied_screenshot","appIdentity":"unknown","observed":"One carousel page with nine photos, white margins, fine gutters and a small footer caption"},"scrl":{"url":"https://apps.apple.com/us/app/scrl-photo-collage-maker/id1289057196","supports":"Structured and freeform collages, seamless panoramic carousels"},"unfold":{"url":"https://play.google.com/store/apps/details?hl=en_US&id=com.moonlab.unfold","supports":"Template collections including Film; customizable text and backgrounds"},"tezza":{"url":"https://apps.apple.com/us/app/tezza-aesthetic-photo-editor/id1393061654","supports":"Film, editorial, magazine, moodboard and minimal template families"},"canva":{"url":"https://www.canva.com/photo-collages/templates/","supports":"Minimalist, travel, scrapbook and instant-photo-style collage examples"},"frame_original":{"type":"original_composition","observed":"FRAME-authored geometry; no claim of popularity or copied commercial templates"},"pinterest_marisilla":{"type":"user_supplied_board","url":"https://es.pinterest.com/marisillarodrig/carrusel-instagram/","reviewedAt":"2026-10-02","observed":"25 public pins reviewed from the 39-pin board: cream editorial grids, instant paper frames, sage organic geometry, lilac editorial pages, travel collage and yellow/pink blocks. FRAME originals adapt photo envelopes; no source images or commercial template files are shipped."}},"selection":{"weightsMeaning":"Product hypotheses based on user preference, not usage statistics; renormalize after eligibility and brief filters","weightScope":"Primary album family, not independent random style on every page","capacity":"photoCount refers to distinct photos required for this variant","coverage":"Every selected photo must appear; never silently discard or duplicate to fill a grid","caption":"Optional user supplied text only; absent text leaves whitespace","density":"Evaluate outer whitespace separately from photos per page","crop":"Reject unsafe subject crops even when a template is otherwise preferred","anotherOption":"Automatic selection excludes the three most recent families. Explicit family selection varies geometry within that family. Coverage and crop safety take precedence.","integrationBoundary":"After PhotoImportController brief and analysis; no additional file event handlers"},"families":[{"id":"museum_notes","name":"Mosaico","priority":1,"initialWeight":16,"preferPurpose":["memory","showcase","story"],"preferVibe":["clean","natural"],"variants":[{"id":"museum_4","pageSpan":1,"photoCount":4,"slots":[{"x":0.06,"y":0.055,"w":0.429,"h":0.40149999999999997,"rotation":0},{"x":0.511,"y":0.055,"w":0.429,"h":0.40149999999999997,"rotation":0},{"x":0.06,"y":0.4785,"w":0.429,"h":0.40149999999999997,"rotation":0},{"x":0.511,"y":0.4785,"w":0.429,"h":0.40149999999999997,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"museum_6","pageSpan":1,"photoCount":6,"slots":[{"x":0.06,"y":0.055,"w":0.2786666666666667,"h":0.40149999999999997,"rotation":0},{"x":0.3606666666666667,"y":0.055,"w":0.2786666666666667,"h":0.40149999999999997,"rotation":0},{"x":0.6613333333333333,"y":0.055,"w":0.2786666666666667,"h":0.40149999999999997,"rotation":0},{"x":0.06,"y":0.4785,"w":0.2786666666666667,"h":0.40149999999999997,"rotation":0},{"x":0.3606666666666667,"y":0.4785,"w":0.2786666666666667,"h":0.40149999999999997,"rotation":0},{"x":0.6613333333333333,"y":0.4785,"w":0.2786666666666667,"h":0.40149999999999997,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"museum_9","pageSpan":1,"photoCount":9,"slots":[{"x":0.06,"y":0.055,"w":0.2786666666666667,"h":0.2603333333333333,"rotation":0},{"x":0.3606666666666667,"y":0.055,"w":0.2786666666666667,"h":0.2603333333333333,"rotation":0},{"x":0.6613333333333333,"y":0.055,"w":0.2786666666666667,"h":0.2603333333333333,"rotation":0},{"x":0.06,"y":0.3373333333333333,"w":0.2786666666666667,"h":0.2603333333333333,"rotation":0},{"x":0.3606666666666667,"y":0.3373333333333333,"w":0.2786666666666667,"h":0.2603333333333333,"rotation":0},{"x":0.6613333333333333,"y":0.3373333333333333,"w":0.2786666666666667,"h":0.2603333333333333,"rotation":0},{"x":0.06,"y":0.6196666666666667,"w":0.2786666666666667,"h":0.2603333333333333,"rotation":0},{"x":0.3606666666666667,"y":0.6196666666666667,"w":0.2786666666666667,"h":0.2603333333333333,"rotation":0},{"x":0.6613333333333333,"y":0.6196666666666667,"w":0.2786666666666667,"h":0.2603333333333333,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}}],"background":"#ffffff","sourceIds":["user_reference","scrl","canva"],"rotationDegrees":0,"covers":[{"id":"museum_notes_cover_open_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.825,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"museum_notes_cover_offset_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.085,"w":0.8271999999999999,"h":0.79,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"museum_notes_cover_close_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.8,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}}],"description":"Tu referencia: mosaicos limpios y una nota al pie.","visualRecipe":"none"},{"id":"gallery_book","name":"Galería","priority":1,"initialWeight":10,"preferPurpose":["memory","story","impact"],"preferVibe":["clean","natural"],"variants":[{"id":"gallery_book_center_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.825,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"gallery_book_left_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.055,"y":0.055,"w":0.84,"h":0.825,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"gallery_book_right_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.105,"y":0.075,"w":0.84,"h":0.805,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"gallery_book_pause_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.17,"w":0.7744,"h":0.64,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"gallery_book_coda_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.11,"w":0.88,"h":0.77,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}}],"background":"#ffffff","sourceIds":["unfold","canva"],"covers":[{"id":"gallery_book_cover_open_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.825,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"gallery_book_cover_offset_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.095,"y":0.085,"w":0.8271999999999999,"h":0.79,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"gallery_book_cover_close_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.8,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}}],"description":"El ritmo pausado de un libro de fotografía.","visualRecipe":"rule"},{"id":"editorial_pair","name":"Dípticos","priority":1,"initialWeight":10,"preferPurpose":["story","memory"],"preferVibe":["clean","natural"],"variants":[{"id":"editorial_pair_diptych_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.06,"y":0.055,"w":0.429,"h":0.825,"rotation":0},{"x":0.511,"y":0.055,"w":0.429,"h":0.825,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"editorial_pair_triptych_4x5","pageSpan":1,"photoCount":3,"slots":[{"x":0.06,"y":0.055,"w":0.2786666666666667,"h":0.825,"rotation":0},{"x":0.3606666666666667,"y":0.055,"w":0.2786666666666667,"h":0.825,"rotation":0},{"x":0.6613333333333333,"y":0.055,"w":0.2786666666666667,"h":0.825,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"editorial_pair_paired_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.40149999999999997,"rotation":0},{"x":0.06,"y":0.4785,"w":0.88,"h":0.40149999999999997,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"editorial_pair_pause_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.17,"w":0.7744,"h":0.64,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"editorial_pair_coda_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.11,"w":0.88,"h":0.77,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}}],"background":"#ffffff","sourceIds":["scrl","tezza"],"covers":[{"id":"editorial_pair_cover_open_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.825,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"editorial_pair_cover_offset_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.085,"w":0.8271999999999999,"h":0.79,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"editorial_pair_cover_close_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.8,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}}],"description":"Dípticos y trípticos para dialogar entre imágenes.","visualRecipe":"hinge"},{"id":"film_archive","name":"Film Archive","priority":2,"initialWeight":8,"preferPurpose":["memory","story"],"preferVibe":["natural","bold"],"variants":[{"id":"film_strip_3","photoCount":3,"pageSpan":1,"slots":[{"x":0.17,"y":0.06,"w":0.66,"h":0.276},{"x":0.17,"y":0.352,"w":0.66,"h":0.276},{"x":0.17,"y":0.644,"w":0.66,"h":0.276}]},{"id":"film_contact_6","photoCount":6,"pageSpan":1,"slots":[{"x":0.06,"y":0.06,"w":0.43,"h":0.276},{"x":0.51,"y":0.06,"w":0.43,"h":0.276},{"x":0.06,"y":0.352,"w":0.43,"h":0.276},{"x":0.51,"y":0.352,"w":0.43,"h":0.276},{"x":0.06,"y":0.644,"w":0.43,"h":0.276},{"x":0.51,"y":0.644,"w":0.43,"h":0.276}]},{"id":"film_archive_pause","photoCount":1,"pageSpan":1,"slots":[{"x":0.42,"y":0.16,"w":0.49,"h":0.55,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"film_archive_coda","photoCount":1,"pageSpan":1,"slots":[{"x":0.06,"y":0.43,"w":0.55,"h":0.39,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"background":"#161616","textureDefault":"none","sourceIds":["unfold","tezza"],"covers":[{"id":"film_archive_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.17,"y":0.06,"w":0.66,"h":0.8}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"film_archive_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.1,"y":0.19,"w":0.8,"h":0.63}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}}],"description":"Tiras y hojas de contacto con ritmo de película.","visualRecipe":"sprockets"},{"id":"travel_journal","name":"Travel Journal","priority":2,"initialWeight":12,"preferPurpose":["story","memory"],"preferVibe":["natural","clean"],"variants":[{"id":"journal_3","photoCount":3,"pageSpan":1,"slots":[{"x":0.08,"y":0.065,"w":0.84,"h":0.49},{"x":0.08,"y":0.57,"w":0.414,"h":0.28},{"x":0.506,"y":0.57,"w":0.414,"h":0.28}],"captionRegion":{"x":0.08,"y":0.9,"w":0.84,"h":0.06}},{"id":"journal_4","photoCount":4,"pageSpan":1,"slots":[{"x":0.08,"y":0.065,"w":0.84,"h":0.49},{"x":0.08,"y":0.57,"w":0.274667,"h":0.28},{"x":0.362667,"y":0.57,"w":0.274667,"h":0.28},{"x":0.645333,"y":0.57,"w":0.274667,"h":0.28}],"captionRegion":{"x":0.08,"y":0.9,"w":0.84,"h":0.06}},{"id":"travel_journal_pause","photoCount":1,"pageSpan":1,"slots":[{"x":0.07,"y":0.16,"w":0.49,"h":0.55,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"travel_journal_coda","photoCount":1,"pageSpan":1,"slots":[{"x":0.38,"y":0.43,"w":0.55,"h":0.39,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"background":"#faf8f3","sourceIds":["canva","tezza"],"covers":[{"id":"travel_journal_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.07,"y":0.06,"w":0.86,"h":0.65}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"travel_journal_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.2,"y":0.11,"w":0.72,"h":0.74}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}}],"description":"Una imagen principal y pequeños recuerdos.","visualRecipe":"journal"},{"id":"continuous","name":"Continuous","priority":2,"initialWeight":6,"preferPurpose":["story","impact"],"preferVibe":["natural","bold"],"variants":[{"id":"continuous_2","photoCount":1,"pageSpan":2,"slots":[{"x":0,"y":0,"w":1,"h":1,"pageIndex":0,"sourceSlice":{"x":0,"y":0,"w":0.5,"h":1}},{"x":0,"y":0,"w":1,"h":1,"pageIndex":1,"sourceSlice":{"x":0.5,"y":0,"w":0.5,"h":1}}]},{"id":"continuous_3","photoCount":1,"pageSpan":3,"slots":[{"x":0,"y":0,"w":1,"h":1,"pageIndex":0,"sourceSlice":{"x":0,"y":0,"w":0.3333333333333333,"h":1}},{"x":0,"y":0,"w":1,"h":1,"pageIndex":1,"sourceSlice":{"x":0.3333333333333333,"y":0,"w":0.3333333333333333,"h":1}},{"x":0,"y":0,"w":1,"h":1,"pageIndex":2,"sourceSlice":{"x":0.6666666666666666,"y":0,"w":0.3333333333333333,"h":1}}]}],"background":"photo","sourceIds":["scrl"],"requirements":["Wide source image adequate for the combined canvas","Faces must avoid each individual page seam"],"covers":[{"id":"continuous_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0,"y":0.2,"w":1,"h":0.6}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"continuous_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.06,"y":0.04,"w":0.88,"h":0.82}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}}],"description":"Paisajes continuos entre páginas, cuando el recorte lo permite.","visualRecipe":"none"},{"id":"soft_scrapbook","name":"Soft Scrapbook","priority":3,"initialWeight":3,"preferPurpose":["memory"],"preferVibe":["bold"],"variants":[{"id":"scrapbook_3","photoCount":3,"pageSpan":1,"slots":[{"x":0.1,"y":0.08,"w":0.64,"h":0.38,"rotation":-2},{"x":0.4,"y":0.38,"w":0.49,"h":0.3,"rotation":2},{"x":0.1,"y":0.6,"w":0.57,"h":0.31,"rotation":-1}]},{"id":"scrapbook_4","photoCount":4,"pageSpan":1,"slots":[{"x":0.1,"y":0.08,"w":0.54,"h":0.34,"rotation":-2},{"x":0.48,"y":0.25,"w":0.42,"h":0.29,"rotation":2},{"x":0.1,"y":0.48,"w":0.46,"h":0.31,"rotation":-1},{"x":0.48,"y":0.65,"w":0.4,"h":0.26,"rotation":2}]},{"id":"soft_scrapbook_pause","photoCount":1,"pageSpan":1,"slots":[{"x":0.07,"y":0.16,"w":0.49,"h":0.55,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"soft_scrapbook_coda","photoCount":1,"pageSpan":1,"slots":[{"x":0.38,"y":0.43,"w":0.55,"h":0.39,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"background":"#faf8f3","allowOverlap":true,"textureDefault":"none","sourceIds":["canva","tezza"],"requirements":["Check rotated bounds","Reject occluded faces and key subjects"],"covers":[{"id":"soft_scrapbook_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.15,"y":0.12,"w":0.68,"h":0.7}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"soft_scrapbook_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.1,"y":0.09,"w":0.7,"h":0.74}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}}],"description":"Recuerdos superpuestos con giros contenidos.","visualRecipe":"tape"},{"id":"color_editorial","name":"Color Editorial","priority":3,"initialWeight":3,"preferPurpose":["impact"],"preferVibe":["color","bold"],"variants":[{"id":"color_hero","photoCount":1,"pageSpan":1,"slots":[{"x":0.08,"y":0.065,"w":0.84,"h":0.81}]},{"id":"color_pair","photoCount":2,"pageSpan":1,"slots":[{"x":0.08,"y":0.12,"w":0.416,"h":0.7},{"x":0.504,"y":0.12,"w":0.416,"h":0.7}]},{"id":"color_editorial_pause","photoCount":1,"pageSpan":1,"slots":[{"x":0.42,"y":0.16,"w":0.49,"h":0.55,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"color_editorial_coda","photoCount":1,"pageSpan":1,"slots":[{"x":0.06,"y":0.43,"w":0.55,"h":0.39,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"background":"single_photo_derived_accent","sourceIds":["tezza","canva"],"covers":[{"id":"color_editorial_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.12,"y":0.12,"w":0.76,"h":0.68}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"color_editorial_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.08,"y":0.2,"w":0.7,"h":0.64}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}}],"description":"Color tomado de tus fotos y composición sobria.","visualRecipe":"blocks"},{"id":"full_bleed","name":"A sangre","description":"Fotos monumentales, cortes limpios y páginas hasta el borde.","priority":1,"initialWeight":12,"preferPurpose":["impact","showcase"],"preferVibe":["clean","bold"],"background":"#ffffff","sourceIds":["frame_original"],"variants":[{"id":"full_bleed_single_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0,"y":0,"w":1,"h":1,"rotation":0}],"captionRegion":{"x":0.04,"y":0.925,"w":1,"h":0.055}},{"id":"full_bleed_pair_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0,"y":0,"w":0.496,"h":1,"rotation":0},{"x":0.504,"y":0,"w":0.496,"h":1,"rotation":0}],"captionRegion":{"x":0.04,"y":0.925,"w":1,"h":0.055}},{"id":"full_bleed_four_4x5","pageSpan":1,"photoCount":4,"slots":[{"x":0,"y":0,"w":0.496,"h":0.496,"rotation":0},{"x":0.504,"y":0,"w":0.496,"h":0.496,"rotation":0},{"x":0,"y":0.504,"w":0.496,"h":0.496,"rotation":0},{"x":0.504,"y":0.504,"w":0.496,"h":0.496,"rotation":0}],"captionRegion":{"x":0.04,"y":0.925,"w":1,"h":0.055}},{"id":"full_bleed_pause_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0,"y":0.17,"w":0.88,"h":0.64,"rotation":0}],"captionRegion":{"x":0.04,"y":0.925,"w":1,"h":0.055}},{"id":"full_bleed_coda_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0,"y":0.11,"w":1,"h":0.77,"rotation":0}],"captionRegion":{"x":0.04,"y":0.925,"w":1,"h":0.055}}],"covers":[{"id":"full_bleed_cover_open_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0,"y":0,"w":1,"h":1,"rotation":0}],"captionRegion":{"x":0.04,"y":0.925,"w":1,"h":0.055}},{"id":"full_bleed_cover_offset_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0,"y":0.085,"w":0.94,"h":0.79,"rotation":0}],"captionRegion":{"x":0.04,"y":0.925,"w":1,"h":0.055}},{"id":"full_bleed_cover_close_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0,"y":0.055,"w":1,"h":0.8,"rotation":0}],"captionRegion":{"x":0.04,"y":0.925,"w":1,"h":0.055}}],"visualRecipe":"none"},{"id":"offset_studies","name":"Asimetría","description":"Asimetría precisa, escalas distintas y espacios inesperados.","priority":1,"initialWeight":12,"preferPurpose":["story","memory"],"preferVibe":["clean","natural"],"background":"#ffffff","sourceIds":["frame_original"],"variants":[{"id":"offset_studies_step_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.06,"y":0.055,"w":0.66,"h":0.53,"rotation":0},{"x":0.35,"y":0.49,"w":0.59,"h":0.39,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"offset_studies_details_4x5","pageSpan":1,"photoCount":3,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.51,"rotation":0},{"x":0.06,"y":0.6,"w":0.43,"h":0.28,"rotation":0},{"x":0.51,"y":0.6,"w":0.43,"h":0.28,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"offset_studies_pause_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.17,"y":0.17,"w":0.7744,"h":0.64,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"offset_studies_coda_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.11,"w":0.88,"h":0.77,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}}],"covers":[{"id":"offset_studies_cover_open_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.825,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"offset_studies_cover_offset_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.085,"w":0.8271999999999999,"h":0.79,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"offset_studies_cover_close_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.8,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}}],"visualRecipe":"rail"},{"id":"cinema_club","name":"Cine","description":"Bandas panorámicas y pausas amplias, como fotogramas.","priority":1,"initialWeight":12,"preferPurpose":["story","impact"],"preferVibe":["clean","bold","natural"],"background":"#101012","sourceIds":["frame_original"],"variants":[{"id":"cinema_club_still_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.025,"y":0.19,"w":0.95,"h":0.6,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"cinema_club_double_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.025,"y":0.07,"w":0.95,"h":0.36,"rotation":0},{"x":0.025,"y":0.51,"w":0.95,"h":0.36,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"cinema_club_reel_4x5","pageSpan":1,"photoCount":3,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.2603333333333333,"rotation":0},{"x":0.06,"y":0.3373333333333333,"w":0.88,"h":0.2603333333333333,"rotation":0},{"x":0.06,"y":0.6196666666666667,"w":0.88,"h":0.2603333333333333,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"cinema_club_pause_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.17,"w":0.7744,"h":0.64,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"cinema_club_coda_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.11,"w":0.88,"h":0.77,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}}],"covers":[{"id":"cinema_club_cover_open_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.825,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"cinema_club_cover_offset_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.085,"w":0.8271999999999999,"h":0.79,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}},{"id":"cinema_club_cover_close_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.8,"rotation":0}],"captionRegion":{"x":0.06,"y":0.925,"w":0.88,"h":0.055}}],"visualRecipe":"screen"},{"id":"collector","name":"Collector","description":"Fotografías pequeñas, silencio visual y márgenes generosos.","priority":1,"initialWeight":12,"preferPurpose":["memory","story"],"preferVibe":["clean","natural"],"background":"#ffffff","sourceIds":["frame_original"],"variants":[{"id":"collector_single","photoCount":1,"pageSpan":1,"slots":[{"x":0.23,"y":0.22,"w":0.54,"h":0.49}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"collector_duo","photoCount":2,"pageSpan":1,"slots":[{"x":0.1,"y":0.14,"w":0.45,"h":0.48},{"x":0.63,"y":0.52,"w":0.24,"h":0.26}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"collector_triplet","photoCount":3,"pageSpan":1,"slots":[{"x":0.14,"y":0.13,"w":0.32,"h":0.32},{"x":0.55,"y":0.27,"w":0.3,"h":0.28},{"x":0.25,"y":0.63,"w":0.35,"h":0.23}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"collector_four","photoCount":4,"pageSpan":1,"slots":[{"x":0.19,"y":0.15,"w":0.2675,"h":0.2625},{"x":0.5425,"y":0.15,"w":0.2675,"h":0.2625},{"x":0.19,"y":0.49749999999999994,"w":0.2675,"h":0.2625},{"x":0.5425,"y":0.49749999999999994,"w":0.2675,"h":0.2625}]},{"id":"collector_pause","photoCount":1,"pageSpan":1,"slots":[{"x":0.42,"y":0.16,"w":0.49,"h":0.55,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"collector_coda","photoCount":1,"pageSpan":1,"slots":[{"x":0.06,"y":0.43,"w":0.55,"h":0.39,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"covers":[{"id":"collector_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.24,"y":0.23,"w":0.52,"h":0.48}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"collector_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.16,"y":0.15,"w":0.6,"h":0.57}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}}],"visualRecipe":"mount"},{"id":"column_house","name":"Column House","description":"Una foto protagonista junto a columnas de detalles.","priority":1,"initialWeight":12,"preferPurpose":["story","memory"],"preferVibe":["clean","natural"],"background":"#f7f6f2","sourceIds":["frame_original"],"variants":[{"id":"column_3","photoCount":3,"pageSpan":1,"slots":[{"x":0.045,"y":0.05,"w":0.56,"h":0.8},{"x":0.635,"y":0.05,"w":0.32,"h":0.385},{"x":0.635,"y":0.465,"w":0.32,"h":0.385}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"column_4","photoCount":4,"pageSpan":1,"slots":[{"x":0.045,"y":0.05,"w":0.56,"h":0.8},{"x":0.635,"y":0.05,"w":0.32,"h":0.25},{"x":0.635,"y":0.325,"w":0.32,"h":0.25},{"x":0.635,"y":0.6,"w":0.32,"h":0.25}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"column_5","photoCount":5,"pageSpan":1,"slots":[{"x":0.04,"y":0.05,"w":0.56,"h":0.81},{"x":0.635,"y":0.05,"w":0.1535,"h":0.396},{"x":0.8065,"y":0.05,"w":0.1535,"h":0.396},{"x":0.635,"y":0.464,"w":0.1535,"h":0.396},{"x":0.8065,"y":0.464,"w":0.1535,"h":0.396}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"column_duo","photoCount":2,"pageSpan":1,"slots":[{"x":0.045,"y":0.05,"w":0.33,"h":0.8},{"x":0.415,"y":0.24,"w":0.54,"h":0.61}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"column_house_pause","photoCount":1,"pageSpan":1,"slots":[{"x":0.07,"y":0.16,"w":0.49,"h":0.55,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"column_house_coda","photoCount":1,"pageSpan":1,"slots":[{"x":0.38,"y":0.43,"w":0.55,"h":0.39,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"covers":[{"id":"column_house_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.53,"y":0.06,"w":0.38,"h":0.8}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"column_house_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.09,"y":0.11,"w":0.43,"h":0.68}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}}],"visualRecipe":"columns"},{"id":"contact_press","name":"Contact Press","description":"Hojas de contacto densas, retícula fina y ritmo de archivo.","priority":1,"initialWeight":12,"preferPurpose":["showcase","memory"],"preferVibe":["clean","natural","bold"],"background":"#191919","sourceIds":["frame_original"],"variants":[{"id":"contact_12","photoCount":12,"pageSpan":1,"slots":[{"x":0.05,"y":0.045,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.35733333333333334,"y":0.045,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.6646666666666667,"y":0.045,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.05,"y":0.25675,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.35733333333333334,"y":0.25675,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.6646666666666667,"y":0.25675,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.05,"y":0.46849999999999997,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.35733333333333334,"y":0.46849999999999997,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.6646666666666667,"y":0.46849999999999997,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.05,"y":0.68025,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.35733333333333334,"y":0.68025,"w":0.2853333333333333,"h":0.18974999999999997},{"x":0.6646666666666667,"y":0.68025,"w":0.2853333333333333,"h":0.18974999999999997}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"contact_8","photoCount":8,"pageSpan":1,"slots":[{"x":0.06,"y":0.045,"w":0.428,"h":0.18824999999999997},{"x":0.512,"y":0.045,"w":0.428,"h":0.18824999999999997},{"x":0.06,"y":0.25725,"w":0.428,"h":0.18824999999999997},{"x":0.512,"y":0.25725,"w":0.428,"h":0.18824999999999997},{"x":0.06,"y":0.4695,"w":0.428,"h":0.18824999999999997},{"x":0.512,"y":0.4695,"w":0.428,"h":0.18824999999999997},{"x":0.06,"y":0.68175,"w":0.428,"h":0.18824999999999997},{"x":0.512,"y":0.68175,"w":0.428,"h":0.18824999999999997}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"contact_6_wide","photoCount":6,"pageSpan":1,"slots":[{"x":0.05,"y":0.16,"w":0.2853333333333333,"h":0.324},{"x":0.35733333333333334,"y":0.16,"w":0.2853333333333333,"h":0.324},{"x":0.6646666666666667,"y":0.16,"w":0.2853333333333333,"h":0.324},{"x":0.05,"y":0.506,"w":0.2853333333333333,"h":0.324},{"x":0.35733333333333334,"y":0.506,"w":0.2853333333333333,"h":0.324},{"x":0.6646666666666667,"y":0.506,"w":0.2853333333333333,"h":0.324}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"contact_4","photoCount":4,"pageSpan":1,"slots":[{"x":0.08,"y":0.08,"w":0.40599999999999997,"h":0.361},{"x":0.514,"y":0.08,"w":0.40599999999999997,"h":0.361},{"x":0.08,"y":0.46900000000000003,"w":0.40599999999999997,"h":0.361},{"x":0.514,"y":0.46900000000000003,"w":0.40599999999999997,"h":0.361}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}}],"covers":[{"id":"contact_press_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.1,"y":0.08,"w":0.8,"h":0.77}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}},{"id":"contact_press_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.16,"y":0.2,"w":0.68,"h":0.62}],"captionRegion":{"x":0.08,"y":0.91,"w":0.84,"h":0.06}}],"visualRecipe":"registration"},{"id":"torn_atelier","name":"Atelier Rasgado","description":"Papel rasgado, fotos amplias y dípticos con aire.","priority":2,"initialWeight":7,"preferPurpose":["story","memory"],"preferVibe":["natural","bold"],"series":"Rasgadas y cortes","cutStyle":"torn","variants":[{"id":"torn_atelier_portrait_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.055,"y":0.055,"w":0.89,"h":0.825,"rotation":0}],"captionRegion":{"x":0.055,"y":0.925,"w":0.89,"h":0.055}},{"id":"torn_atelier_diptych_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.055,"y":0.055,"w":0.434,"h":0.825,"rotation":0},{"x":0.511,"y":0.055,"w":0.434,"h":0.825,"rotation":0}],"captionRegion":{"x":0.055,"y":0.925,"w":0.89,"h":0.055}},{"id":"torn_atelier_asymmetric_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.055,"y":0.06,"w":0.89,"h":0.48,"rotation":0},{"x":0.27,"y":0.59,"w":0.675,"h":0.29,"rotation":0}],"captionRegion":{"x":0.055,"y":0.925,"w":0.89,"h":0.055}},{"id":"torn_atelier_pause_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.055,"y":0.17,"w":0.7832,"h":0.64,"rotation":0}],"captionRegion":{"x":0.055,"y":0.925,"w":0.89,"h":0.055}},{"id":"torn_atelier_coda_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.055,"y":0.11,"w":0.89,"h":0.77,"rotation":0}],"captionRegion":{"x":0.055,"y":0.925,"w":0.89,"h":0.055}}],"covers":[{"id":"torn_atelier_cover_open_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.055,"y":0.055,"w":0.89,"h":0.825,"rotation":0}],"captionRegion":{"x":0.055,"y":0.925,"w":0.89,"h":0.055}},{"id":"torn_atelier_cover_offset_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.055,"y":0.085,"w":0.8366,"h":0.79,"rotation":0}],"captionRegion":{"x":0.055,"y":0.925,"w":0.89,"h":0.055}},{"id":"torn_atelier_cover_close_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.055,"y":0.055,"w":0.89,"h":0.8,"rotation":0}],"captionRegion":{"x":0.055,"y":0.925,"w":0.89,"h":0.055}}],"visualRecipe":"atelier"},{"id":"torn_horizon","name":"Horizonte Rasgado","description":"Fotos con bordes rasgados, capas de papel y panorámicas que continúan entre páginas.","priority":2,"initialWeight":7,"preferPurpose":["story","memory"],"preferVibe":["natural","bold"],"series":"Rasgadas y cortes","cutStyle":"horizon","variants":[{"id":"torn_horizon_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.065,"y":0.15,"w":0.87,"h":0.66,"rotation":0}],"captionRegion":{"x":0.07,"y":0.92,"w":0.86,"h":0.055}},{"id":"torn_horizon_2","photoCount":2,"pageSpan":1,"slots":[{"x":0.06,"y":0.07,"w":0.88,"h":0.37,"rotation":0},{"x":0.06,"y":0.49,"w":0.88,"h":0.37,"rotation":0}],"captionRegion":{"x":0.07,"y":0.92,"w":0.86,"h":0.055}},{"id":"torn_horizon_3","photoCount":3,"pageSpan":1,"slots":[{"x":0.06,"y":0.055,"w":0.88,"h":0.245,"rotation":0},{"x":0.06,"y":0.335,"w":0.88,"h":0.245,"rotation":0},{"x":0.06,"y":0.615,"w":0.88,"h":0.245,"rotation":0}],"captionRegion":{"x":0.07,"y":0.92,"w":0.86,"h":0.055}},{"id":"torn_horizon_pause","photoCount":1,"pageSpan":1,"slots":[{"x":0.42,"y":0.16,"w":0.49,"h":0.55,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"torn_horizon_coda","photoCount":1,"pageSpan":1,"slots":[{"x":0.06,"y":0.43,"w":0.55,"h":0.39,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"horizon_spread_2","photoCount":1,"pageSpan":2,"slots":[{"x":0,"y":0,"w":2,"h":1,"rotation":0}]},{"id":"horizon_spread_3","photoCount":1,"pageSpan":3,"slots":[{"x":0,"y":0,"w":3,"h":1,"rotation":0}]}],"covers":[{"id":"torn_horizon_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.04,"y":0.19,"w":0.92,"h":0.49,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"torn_horizon_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.1,"y":0.36,"w":0.78,"h":0.43,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"visualRecipe":"horizon","crossPage":true},{"id":"cut_diagonal","name":"Corte Diagonal","description":"Esquinas cortadas y composiciones asimétricas.","priority":2,"initialWeight":7,"preferPurpose":["story","memory"],"preferVibe":["natural","bold"],"series":"Rasgadas y cortes","cutStyle":"diagonal","variants":[{"id":"cut_diagonal_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.08,"y":0.07,"w":0.77,"h":0.77,"rotation":0}],"captionRegion":{"x":0.07,"y":0.92,"w":0.86,"h":0.055}},{"id":"cut_diagonal_2","photoCount":2,"pageSpan":1,"slots":[{"x":0.065,"y":0.07,"w":0.56,"h":0.49,"rotation":0},{"x":0.45,"y":0.6,"w":0.485,"h":0.28,"rotation":0}],"captionRegion":{"x":0.07,"y":0.92,"w":0.86,"h":0.055}},{"id":"cut_diagonal_3","photoCount":2,"pageSpan":1,"slots":[{"x":0.07,"y":0.09,"w":0.42,"h":0.7,"rotation":0},{"x":0.55,"y":0.19,"w":0.38,"h":0.61,"rotation":0}],"captionRegion":{"x":0.07,"y":0.92,"w":0.86,"h":0.055}},{"id":"cut_diagonal_pause","photoCount":1,"pageSpan":1,"slots":[{"x":0.07,"y":0.16,"w":0.49,"h":0.55,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"cut_diagonal_coda","photoCount":1,"pageSpan":1,"slots":[{"x":0.38,"y":0.43,"w":0.55,"h":0.39,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"covers":[{"id":"cut_diagonal_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.05,"y":0.05,"w":0.57,"h":0.72,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"cut_diagonal_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.38,"y":0.19,"w":0.57,"h":0.64,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"visualRecipe":"diagonal"},{"id":"cut_mosaic","name":"Mosaico Cortado","description":"Recortes geométricos con detalles de revista.","priority":2,"initialWeight":7,"preferPurpose":["story","memory"],"preferVibe":["natural","bold"],"series":"Rasgadas y cortes","cutStyle":"notch","variants":[{"id":"cut_mosaic_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.13,"y":0.07,"w":0.74,"h":0.78,"rotation":0}],"captionRegion":{"x":0.07,"y":0.92,"w":0.86,"h":0.055}},{"id":"cut_mosaic_2","photoCount":3,"pageSpan":1,"slots":[{"x":0.07,"y":0.065,"w":0.53,"h":0.48,"rotation":0},{"x":0.66,"y":0.065,"w":0.27,"h":0.48,"rotation":0},{"x":0.07,"y":0.6,"w":0.86,"h":0.28,"rotation":0}],"captionRegion":{"x":0.07,"y":0.92,"w":0.86,"h":0.055}},{"id":"cut_mosaic_3","photoCount":4,"pageSpan":1,"slots":[{"x":0.065,"y":0.07,"w":0.4,"h":0.37,"rotation":0},{"x":0.535,"y":0.07,"w":0.4,"h":0.37,"rotation":0},{"x":0.065,"y":0.51,"w":0.4,"h":0.37,"rotation":0},{"x":0.535,"y":0.51,"w":0.4,"h":0.37,"rotation":0}],"captionRegion":{"x":0.07,"y":0.92,"w":0.86,"h":0.055}},{"id":"cut_mosaic_pause","photoCount":1,"pageSpan":1,"slots":[{"x":0.42,"y":0.16,"w":0.49,"h":0.55,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"cut_mosaic_coda","photoCount":1,"pageSpan":1,"slots":[{"x":0.06,"y":0.43,"w":0.55,"h":0.39,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"covers":[{"id":"cut_mosaic_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.16,"y":0.07,"w":0.66,"h":0.57,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"cut_mosaic_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.06,"y":0.33,"w":0.78,"h":0.47,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}],"visualRecipe":"mosaic"},{"id":"bauhaus_blocks","name":"Bauhaus","description":"Bloques de color, fotos desplazadas y contrastes de escala.","priority":1,"initialWeight":10,"preferPurpose":["story","memory","impact"],"preferVibe":["natural","bold"],"background":"#efe9de","sourceIds":["frame_original"],"visualRecipe":"blocks","variants":[{"id":"bauhaus_blocks_1","photoCount":2,"pageSpan":1,"slots":[{"x":0.06,"y":0.09,"w":0.61,"h":0.62,"rotation":0},{"x":0.71,"y":0.48,"w":0.23,"h":0.33,"rotation":0}]},{"id":"bauhaus_blocks_2","photoCount":3,"pageSpan":1,"slots":[{"x":0.07,"y":0.07,"w":0.35,"h":0.38,"rotation":0},{"x":0.49,"y":0.27,"w":0.44,"h":0.53,"rotation":0},{"x":0.08,"y":0.65,"w":0.31,"h":0.22,"rotation":0}]},{"id":"bauhaus_blocks_3","photoCount":1,"pageSpan":1,"slots":[{"x":0.08,"y":0.13,"w":0.78,"h":0.59,"rotation":0}]},{"id":"bauhaus_blocks_4","photoCount":3,"pageSpan":1,"slots":[{"x":0.06,"y":0.07,"w":0.42,"h":0.38,"rotation":0},{"x":0.52,"y":0.07,"w":0.42,"h":0.38,"rotation":0},{"x":0.25,"y":0.53,"w":0.5,"h":0.32,"rotation":0}]}],"covers":[{"id":"bauhaus_blocks_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.06,"y":0.06,"w":0.63,"h":0.67,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"bauhaus_blocks_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.4,"y":0.27,"w":0.54,"h":0.56,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"bauhaus_blocks_cover_3","photoCount":1,"pageSpan":1,"slots":[{"x":0.07,"y":0.41,"w":0.62,"h":0.43,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}]},{"id":"margin_notes","name":"Margen","description":"Mucho aire, líneas finas y una lectura de izquierda a derecha.","priority":1,"initialWeight":10,"preferPurpose":["story","memory","impact"],"preferVibe":["natural","soft"],"background":"#fbfaf6","sourceIds":["frame_original"],"visualRecipe":"margin","variants":[{"id":"margin_notes_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.19,"y":0.09,"w":0.71,"h":0.71,"rotation":0}]},{"id":"margin_notes_2","photoCount":2,"pageSpan":1,"slots":[{"x":0.19,"y":0.08,"w":0.49,"h":0.43,"rotation":0},{"x":0.46,"y":0.57,"w":0.43,"h":0.27,"rotation":0}]},{"id":"margin_notes_3","photoCount":2,"pageSpan":1,"slots":[{"x":0.19,"y":0.1,"w":0.31,"h":0.67,"rotation":0},{"x":0.59,"y":0.37,"w":0.31,"h":0.42,"rotation":0}]},{"id":"margin_notes_4","photoCount":3,"pageSpan":1,"slots":[{"x":0.19,"y":0.08,"w":0.7,"h":0.27,"rotation":0},{"x":0.19,"y":0.4,"w":0.44,"h":0.43,"rotation":0},{"x":0.7,"y":0.5,"w":0.21,"h":0.29,"rotation":0}]}],"covers":[{"id":"margin_notes_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.21,"y":0.07,"w":0.69,"h":0.72,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"margin_notes_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.21,"y":0.34,"w":0.46,"h":0.5,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"margin_notes_cover_3","photoCount":1,"pageSpan":1,"slots":[{"x":0.39,"y":0.12,"w":0.51,"h":0.61,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}]},{"id":"stacked_index","name":"Archivo Apilado","description":"Tarjetas con cantos visibles, escalas pequeñas y una pausa amplia.","priority":1,"initialWeight":10,"preferPurpose":["story","memory","impact"],"preferVibe":["natural","bold"],"background":"#e7e0d3","sourceIds":["frame_original"],"visualRecipe":"stack","variants":[{"id":"stacked_index_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.16,"y":0.13,"w":0.62,"h":0.61,"rotation":0}]},{"id":"stacked_index_2","photoCount":2,"pageSpan":1,"slots":[{"x":0.06,"y":0.12,"w":0.4,"h":0.35,"rotation":0},{"x":0.54,"y":0.49,"w":0.4,"h":0.35,"rotation":0}]},{"id":"stacked_index_3","photoCount":3,"pageSpan":1,"slots":[{"x":0.08,"y":0.08,"w":0.36,"h":0.27,"rotation":0},{"x":0.55,"y":0.3,"w":0.36,"h":0.27,"rotation":0},{"x":0.18,"y":0.63,"w":0.36,"h":0.27,"rotation":0}]},{"id":"stacked_index_4","photoCount":3,"pageSpan":1,"slots":[{"x":0.08,"y":0.12,"w":0.36,"h":0.65,"rotation":0},{"x":0.58,"y":0.12,"w":0.34,"h":0.28,"rotation":0},{"x":0.58,"y":0.5,"w":0.34,"h":0.28,"rotation":0}]}],"covers":[{"id":"stacked_index_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.08,"y":0.11,"w":0.64,"h":0.65,"rotation":-2}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"stacked_index_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.3,"y":0.2,"w":0.58,"h":0.56,"rotation":2}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"stacked_index_cover_3","photoCount":1,"pageSpan":1,"slots":[{"x":0.1,"y":0.33,"w":0.67,"h":0.5,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}]},{"id":"neon_stage","name":"Neón","description":"Escenario oscuro, barras intensas y encuadres como carteles.","priority":1,"initialWeight":10,"preferPurpose":["story","memory","impact"],"preferVibe":["natural","soft"],"background":"#101017","sourceIds":["frame_original"],"visualRecipe":"neon","variants":[{"id":"neon_stage_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.12,"y":0.12,"w":0.66,"h":0.69,"rotation":0}]},{"id":"neon_stage_2","photoCount":2,"pageSpan":1,"slots":[{"x":0.08,"y":0.08,"w":0.84,"h":0.39,"rotation":0},{"x":0.29,"y":0.55,"w":0.56,"h":0.31,"rotation":0}]},{"id":"neon_stage_3","photoCount":3,"pageSpan":1,"slots":[{"x":0.08,"y":0.1,"w":0.27,"h":0.62,"rotation":0},{"x":0.41,"y":0.27,"w":0.27,"h":0.62,"rotation":0},{"x":0.74,"y":0.1,"w":0.18,"h":0.36,"rotation":0}]},{"id":"neon_stage_4","photoCount":1,"pageSpan":1,"slots":[{"x":0.22,"y":0.25,"w":0.6,"h":0.48,"rotation":0}]}],"covers":[{"id":"neon_stage_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.1,"y":0.08,"w":0.78,"h":0.73,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"neon_stage_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.33,"y":0.24,"w":0.55,"h":0.59,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"neon_stage_cover_3","photoCount":1,"pageSpan":1,"slots":[{"x":0.13,"y":0.33,"w":0.5,"h":0.48,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}]},{"id":"blueprint","name":"Blueprint","description":"Retícula azul, cruces de registro y composiciones arquitectónicas.","priority":1,"initialWeight":10,"preferPurpose":["story","memory","impact"],"preferVibe":["natural","bold"],"background":"#122d48","sourceIds":["frame_original"],"visualRecipe":"grid","variants":[{"id":"blueprint_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.14,"y":0.09,"w":0.73,"h":0.69,"rotation":0}]},{"id":"blueprint_2","photoCount":2,"pageSpan":1,"slots":[{"x":0.09,"y":0.09,"w":0.33,"h":0.69,"rotation":0},{"x":0.55,"y":0.25,"w":0.36,"h":0.43,"rotation":0}]},{"id":"blueprint_3","photoCount":3,"pageSpan":1,"slots":[{"x":0.1,"y":0.1,"w":0.53,"h":0.39,"rotation":0},{"x":0.69,"y":0.1,"w":0.21,"h":0.39,"rotation":0},{"x":0.1,"y":0.59,"w":0.8,"h":0.26,"rotation":0}]},{"id":"blueprint_4","photoCount":2,"pageSpan":1,"slots":[{"x":0.12,"y":0.13,"w":0.33,"h":0.29,"rotation":0},{"x":0.56,"y":0.56,"w":0.33,"h":0.29,"rotation":0}]}],"covers":[{"id":"blueprint_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.17,"y":0.1,"w":0.7,"h":0.7,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"blueprint_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.08,"y":0.18,"w":0.49,"h":0.57,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"blueprint_cover_3","photoCount":1,"pageSpan":1,"slots":[{"x":0.43,"y":0.37,"w":0.44,"h":0.47,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}]},{"id":"linen_album","name":"Lino","description":"Papel cálido, esquinas de montaje y fotos que respiran.","priority":1,"initialWeight":10,"preferPurpose":["story","memory","impact"],"preferVibe":["natural","soft"],"background":"#f3ecde","sourceIds":["frame_original"],"visualRecipe":"corners","variants":[{"id":"linen_album_single_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.075,"y":0.055,"w":0.85,"h":0.825,"rotation":0}],"captionRegion":{"x":0.075,"y":0.925,"w":0.85,"h":0.055}},{"id":"linen_album_pair_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.075,"y":0.055,"w":0.414,"h":0.825,"rotation":0},{"x":0.511,"y":0.055,"w":0.414,"h":0.825,"rotation":0}],"captionRegion":{"x":0.075,"y":0.925,"w":0.85,"h":0.055}},{"id":"linen_album_four_4x5","pageSpan":1,"photoCount":4,"slots":[{"x":0.075,"y":0.055,"w":0.414,"h":0.40149999999999997,"rotation":0},{"x":0.511,"y":0.055,"w":0.414,"h":0.40149999999999997,"rotation":0},{"x":0.075,"y":0.4785,"w":0.414,"h":0.40149999999999997,"rotation":0},{"x":0.511,"y":0.4785,"w":0.414,"h":0.40149999999999997,"rotation":0}],"captionRegion":{"x":0.075,"y":0.925,"w":0.85,"h":0.055}},{"id":"linen_album_pause_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.075,"y":0.17,"w":0.748,"h":0.64,"rotation":0}],"captionRegion":{"x":0.075,"y":0.925,"w":0.85,"h":0.055}},{"id":"linen_album_coda_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.075,"y":0.11,"w":0.85,"h":0.77,"rotation":0}],"captionRegion":{"x":0.075,"y":0.925,"w":0.85,"h":0.055}}],"covers":[{"id":"linen_album_cover_open_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.075,"y":0.055,"w":0.85,"h":0.825,"rotation":0}],"captionRegion":{"x":0.075,"y":0.925,"w":0.85,"h":0.055}},{"id":"linen_album_cover_offset_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.075,"y":0.085,"w":0.7989999999999999,"h":0.79,"rotation":0}],"captionRegion":{"x":0.075,"y":0.925,"w":0.85,"h":0.055}},{"id":"linen_album_cover_close_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.075,"y":0.055,"w":0.85,"h":0.8,"rotation":0}],"captionRegion":{"x":0.075,"y":0.925,"w":0.85,"h":0.055}}]},{"id":"postage_album","name":"Correspondencia","description":"Bordes perforados, piezas sueltas y el ritmo de una colección postal.","priority":1,"initialWeight":10,"preferPurpose":["story","memory","impact"],"preferVibe":["natural","bold"],"background":"#eae4db","sourceIds":["frame_original"],"visualRecipe":"postage","variants":[{"id":"postage_album_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.14,"y":0.13,"w":0.68,"h":0.61,"rotation":0}]},{"id":"postage_album_2","photoCount":2,"pageSpan":1,"slots":[{"x":0.08,"y":0.11,"w":0.34,"h":0.36,"rotation":0},{"x":0.56,"y":0.49,"w":0.36,"h":0.37,"rotation":0}]},{"id":"postage_album_3","photoCount":3,"pageSpan":1,"slots":[{"x":0.08,"y":0.1,"w":0.35,"h":0.6,"rotation":0},{"x":0.57,"y":0.14,"w":0.35,"h":0.29,"rotation":0},{"x":0.57,"y":0.56,"w":0.35,"h":0.29,"rotation":0}]},{"id":"postage_album_4","photoCount":2,"pageSpan":1,"slots":[{"x":0.08,"y":0.12,"w":0.84,"h":0.28,"rotation":0},{"x":0.24,"y":0.55,"w":0.52,"h":0.28,"rotation":0}]}],"covers":[{"id":"postage_album_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.11,"y":0.1,"w":0.64,"h":0.69,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"postage_album_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.25,"y":0.21,"w":0.66,"h":0.6,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"postage_album_cover_3","photoCount":1,"pageSpan":1,"slots":[{"x":0.11,"y":0.31,"w":0.57,"h":0.47,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}]},{"id":"ribbon_flow","name":"Cinta","description":"Bandas de fondo y una secuencia que cambia de eje y altura.","priority":1,"initialWeight":10,"preferPurpose":["story","memory","impact"],"preferVibe":["natural","soft"],"background":"#f8f5ef","sourceIds":["frame_original"],"visualRecipe":"ribbon","variants":[{"id":"ribbon_flow_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.06,"y":0.17,"w":0.67,"h":0.62,"rotation":0}]},{"id":"ribbon_flow_2","photoCount":2,"pageSpan":1,"slots":[{"x":0.07,"y":0.1,"w":0.42,"h":0.44,"rotation":0},{"x":0.54,"y":0.41,"w":0.39,"h":0.42,"rotation":0}]},{"id":"ribbon_flow_3","photoCount":3,"pageSpan":1,"slots":[{"x":0.06,"y":0.13,"w":0.26,"h":0.65,"rotation":0},{"x":0.37,"y":0.23,"w":0.26,"h":0.55,"rotation":0},{"x":0.69,"y":0.4,"w":0.25,"h":0.38,"rotation":0}]},{"id":"ribbon_flow_4","photoCount":2,"pageSpan":1,"slots":[{"x":0.24,"y":0.1,"w":0.7,"h":0.37,"rotation":0},{"x":0.07,"y":0.6,"w":0.54,"h":0.26,"rotation":0}]}],"covers":[{"id":"ribbon_flow_cover_1","photoCount":1,"pageSpan":1,"slots":[{"x":0.16,"y":0.13,"w":0.68,"h":0.69,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"ribbon_flow_cover_2","photoCount":1,"pageSpan":1,"slots":[{"x":0.3,"y":0.11,"w":0.62,"h":0.57,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}},{"id":"ribbon_flow_cover_3","photoCount":1,"pageSpan":1,"slots":[{"x":0.12,"y":0.26,"w":0.51,"h":0.52,"rotation":0}],"captionRegion":{"x":0.08,"y":0.92,"w":0.84,"h":0.055}}]},{"id":"editorial_studio","name":"Estudio editorial","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["clean","natural"],"background":"#f4efe6","visualRecipe":"studio","description":"Marfil, líneas finas y dípticos con aire de revista.","collection":"editorial_collage","sourceIds":["pinterest_marisilla","frame_original"],"referencePins":["https://www.pinterest.com/pin/355362226859983756/","https://www.pinterest.com/pin/355362226859983833/"],"allowOverlap":false,"variants":[{"id":"editorial_studio_feature_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.08,"y":0.08,"w":0.84,"h":0.75,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"editorial_studio_columns_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.08,"y":0.12,"w":0.39,"h":0.69,"rotation":0},{"x":0.53,"y":0.2,"w":0.39,"h":0.61,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"editorial_studio_essay_4x5","pageSpan":1,"photoCount":3,"slots":[{"x":0.09,"y":0.08,"w":0.82,"h":0.47,"rotation":0},{"x":0.09,"y":0.63,"w":0.39,"h":0.24,"rotation":0},{"x":0.53,"y":0.63,"w":0.38,"h":0.24,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}],"covers":[{"id":"editorial_studio_cover_0_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.1,"y":0.13,"w":0.8,"h":0.66,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"editorial_studio_cover_1_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.08,"y":0.1,"w":0.72,"h":0.72,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"editorial_studio_cover_2_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.2,"y":0.14,"w":0.7,"h":0.65,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}]},{"id":"instant_paper","name":"Álbum de papel","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["clean","natural"],"background":"#e7d9c9","visualRecipe":"instant","description":"Marcos de foto instantánea, cinta y pequeños grupos de recuerdos.","collection":"editorial_collage","sourceIds":["pinterest_marisilla","frame_original"],"referencePins":["https://www.pinterest.com/pin/355362226859983825/","https://www.pinterest.com/pin/355362226859983830/"],"allowOverlap":false,"variants":[{"id":"instant_paper_album_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.12,"y":0.08,"w":0.76,"h":0.68,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"instant_paper_pair_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.08,"y":0.12,"w":0.38,"h":0.62,"rotation":0},{"x":0.55,"y":0.2,"w":0.37,"h":0.58,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"instant_paper_three_4x5","pageSpan":1,"photoCount":3,"slots":[{"x":0.1,"y":0.07,"w":0.48,"h":0.4,"rotation":0},{"x":0.64,"y":0.1,"w":0.25,"h":0.29,"rotation":0},{"x":0.34,"y":0.6,"w":0.54,"h":0.25,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}],"covers":[{"id":"instant_paper_cover_0_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.16,"y":0.12,"w":0.68,"h":0.62,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"instant_paper_cover_1_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.11,"y":0.1,"w":0.74,"h":0.68,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"instant_paper_cover_2_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.22,"y":0.16,"w":0.63,"h":0.61,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}]},{"id":"sage_shapes","name":"Salvia orgánica","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["clean","natural"],"background":"#eef0e6","visualRecipe":"sage","description":"Formas suaves, tonos salvia y fotografías con espacio para respirar.","collection":"editorial_collage","sourceIds":["pinterest_marisilla","frame_original"],"referencePins":["https://www.pinterest.com/pin/355362226855162742/","https://www.pinterest.com/pin/355362226859983745/"],"allowOverlap":false,"variants":[{"id":"sage_shapes_botanical_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.12,"y":0.12,"w":0.76,"h":0.69,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"sage_shapes_balance_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.08,"y":0.14,"w":0.4,"h":0.62,"rotation":0},{"x":0.55,"y":0.25,"w":0.36,"h":0.54,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"sage_shapes_study_4x5","pageSpan":1,"photoCount":3,"slots":[{"x":0.08,"y":0.1,"w":0.84,"h":0.45,"rotation":0},{"x":0.17,"y":0.62,"w":0.32,"h":0.24,"rotation":0},{"x":0.56,"y":0.62,"w":0.32,"h":0.24,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}],"covers":[{"id":"sage_shapes_cover_0_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.13,"y":0.17,"w":0.7,"h":0.62,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"sage_shapes_cover_1_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.1,"y":0.11,"w":0.76,"h":0.69,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"sage_shapes_cover_2_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.21,"y":0.13,"w":0.69,"h":0.63,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}]},{"id":"lilac_pages","name":"Páginas lavanda","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["clean","natural"],"background":"#e3dfeb","visualRecipe":"lilac","description":"Lavanda suave, bandas crema y una secuencia editorial delicada.","collection":"editorial_collage","sourceIds":["pinterest_marisilla","frame_original"],"referencePins":["https://www.pinterest.com/pin/355362226859983748/"],"allowOverlap":false,"variants":[{"id":"lilac_pages_portrait_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.16,"y":0.13,"w":0.68,"h":0.69,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"lilac_pages_spread_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.09,"y":0.2,"w":0.36,"h":0.59,"rotation":0},{"x":0.53,"y":0.13,"w":0.38,"h":0.65,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"lilac_pages_sequence_4x5","pageSpan":1,"photoCount":3,"slots":[{"x":0.09,"y":0.11,"w":0.82,"h":0.42,"rotation":0},{"x":0.09,"y":0.61,"w":0.37,"h":0.25,"rotation":0},{"x":0.54,"y":0.61,"w":0.37,"h":0.25,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}],"covers":[{"id":"lilac_pages_cover_0_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.12,"y":0.21,"w":0.76,"h":0.57,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"lilac_pages_cover_1_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.16,"y":0.15,"w":0.68,"h":0.65,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"lilac_pages_cover_2_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.09,"y":0.19,"w":0.81,"h":0.62,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}]},{"id":"travel_papers","name":"Bitácora collage","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["clean","natural"],"background":"#f0eadf","visualRecipe":"travel","description":"Papeles crema, cinta y composiciones de viaje en verde oliva.","collection":"editorial_collage","sourceIds":["pinterest_marisilla","frame_original"],"referencePins":["https://www.pinterest.com/pin/355362226859983751/","https://www.pinterest.com/pin/355362226855162745/","https://www.pinterest.com/pin/355362226859983761/"],"allowOverlap":false,"variants":[{"id":"travel_papers_journey_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.08,"y":0.07,"w":0.84,"h":0.77,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"travel_papers_postcards_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.06,"y":0.09,"w":0.44,"h":0.68,"rotation":0},{"x":0.56,"y":0.22,"w":0.37,"h":0.6,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"travel_papers_diary_4x5","pageSpan":1,"photoCount":3,"slots":[{"x":0.07,"y":0.08,"w":0.86,"h":0.45,"rotation":0},{"x":0.09,"y":0.61,"w":0.34,"h":0.27,"rotation":0},{"x":0.49,"y":0.6,"w":0.43,"h":0.27,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}],"covers":[{"id":"travel_papers_cover_0_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.07,"y":0.09,"w":0.84,"h":0.7,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"travel_papers_cover_1_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.13,"y":0.13,"w":0.79,"h":0.67,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"travel_papers_cover_2_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.09,"y":0.07,"w":0.8,"h":0.77,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}]},{"id":"pop_cards","name":"Pop de color","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["color","bold"],"background":"#f5e774","visualRecipe":"pop","description":"Amarillo, rosa y marcos gráficos para fotos con carácter.","collection":"editorial_collage","sourceIds":["pinterest_marisilla","frame_original"],"referencePins":["https://www.pinterest.com/pin/355362226859983746/"],"allowOverlap":false,"variants":[{"id":"pop_cards_poster_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.14,"y":0.1,"w":0.72,"h":0.75,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"pop_cards_duo_4x5","pageSpan":1,"photoCount":2,"slots":[{"x":0.09,"y":0.12,"w":0.36,"h":0.66,"rotation":0},{"x":0.55,"y":0.2,"w":0.36,"h":0.62,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"pop_cards_tiles_4x5","pageSpan":1,"photoCount":3,"slots":[{"x":0.1,"y":0.09,"w":0.8,"h":0.45,"rotation":0},{"x":0.1,"y":0.62,"w":0.34,"h":0.23,"rotation":0},{"x":0.56,"y":0.62,"w":0.34,"h":0.23,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}],"covers":[{"id":"pop_cards_cover_0_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.14,"y":0.14,"w":0.72,"h":0.66,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"pop_cards_cover_1_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.11,"y":0.09,"w":0.73,"h":0.75,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}},{"id":"pop_cards_cover_2_4x5","pageSpan":1,"photoCount":1,"slots":[{"x":0.23,"y":0.17,"w":0.65,"h":0.65,"rotation":0}],"captionRegion":{"x":0.09,"y":0.925,"w":0.82,"h":0.055}}]},{"id":"retro_porcelain","name":"Porcelana vintage","description":"Tres franjas con borde marfil.","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["natural","soft","clean"],"background":"#f8f5ef","sourceIds":["frame_original"],"collection":"retro_collage","visualRecipe":"none","collageFirst":true,"curated":true,"variants":[{"id":"retro_porcelain_collage","pageSpan":1,"photoCount":3,"slots":[{"x":0.06,"y":0.06,"w":0.88,"h":0.2786666666666667,"rotation":0},{"x":0.06,"y":0.3606666666666667,"w":0.88,"h":0.2786666666666667,"rotation":0},{"x":0.06,"y":0.6613333333333333,"w":0.88,"h":0.2786666666666667,"rotation":0}]},{"id":"retro_porcelain_alternate","pageSpan":1,"photoCount":2,"slots":[{"x":0.06,"y":0.06,"w":0.88,"h":0.429,"rotation":0},{"x":0.06,"y":0.511,"w":0.88,"h":0.429,"rotation":0}]}],"covers":[{"id":"retro_porcelain_cover_a","pageSpan":1,"photoCount":1,"slots":[{"x":0.065,"y":0.055,"w":0.87,"h":0.86,"rotation":0}]},{"id":"retro_porcelain_cover_b","pageSpan":1,"photoCount":1,"slots":[{"x":0.12,"y":0.1,"w":0.8,"h":0.78,"rotation":0}]}]},{"id":"retro_contact","name":"Contacto retro","description":"Franjas fotográficas a sangre.","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["natural","soft","clean"],"background":"#342d27","sourceIds":["frame_original"],"collection":"retro_collage","visualRecipe":"none","collageFirst":true,"curated":true,"variants":[{"id":"retro_contact_collage","pageSpan":1,"photoCount":3,"slots":[{"x":0,"y":0,"w":1,"h":0.3333333333333333,"rotation":0},{"x":0,"y":0.3333333333333333,"w":1,"h":0.3333333333333333,"rotation":0},{"x":0,"y":0.6666666666666666,"w":1,"h":0.3333333333333333,"rotation":0}]},{"id":"retro_contact_alternate","pageSpan":1,"photoCount":2,"slots":[{"x":0,"y":0,"w":1,"h":0.5,"rotation":0},{"x":0,"y":0.5,"w":1,"h":0.5,"rotation":0}]}],"covers":[{"id":"retro_contact_cover_a","pageSpan":1,"photoCount":1,"slots":[{"x":0.069,"y":0.055,"w":0.862,"h":0.86,"rotation":0}]},{"id":"retro_contact_cover_b","pageSpan":1,"photoCount":1,"slots":[{"x":0.12,"y":0.1,"w":0.8,"h":0.78,"rotation":0}]}]},{"id":"retro_powder","name":"Azul nostalgia","description":"Marcos azul empolvado.","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["natural","soft","clean"],"background":"#a8c9df","sourceIds":["frame_original"],"collection":"retro_collage","visualRecipe":"none","collageFirst":true,"curated":true,"variants":[{"id":"retro_powder_collage","pageSpan":1,"photoCount":3,"slots":[{"x":0.075,"y":0.075,"w":0.85,"h":0.26466666666666666,"rotation":0},{"x":0.075,"y":0.3676666666666667,"w":0.85,"h":0.26466666666666666,"rotation":0},{"x":0.075,"y":0.6603333333333333,"w":0.85,"h":0.26466666666666666,"rotation":0}]},{"id":"retro_powder_alternate","pageSpan":1,"photoCount":4,"slots":[{"x":0.075,"y":0.075,"w":0.411,"h":0.411,"rotation":0},{"x":0.514,"y":0.075,"w":0.411,"h":0.411,"rotation":0},{"x":0.075,"y":0.514,"w":0.411,"h":0.411,"rotation":0},{"x":0.514,"y":0.514,"w":0.411,"h":0.411,"rotation":0}]}],"covers":[{"id":"retro_powder_cover_a","pageSpan":1,"photoCount":1,"slots":[{"x":0.07300000000000001,"y":0.055,"w":0.854,"h":0.86,"rotation":0}]},{"id":"retro_powder_cover_b","pageSpan":1,"photoCount":1,"slots":[{"x":0.12,"y":0.1,"w":0.8,"h":0.78,"rotation":0}]}]},{"id":"retro_olive","name":"Mosaico oliva","description":"Cuatro escenas y uniones limpias.","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["natural","soft","clean"],"background":"#777c68","sourceIds":["frame_original"],"collection":"retro_collage","visualRecipe":"none","collageFirst":true,"curated":true,"variants":[{"id":"retro_olive_collage","pageSpan":1,"photoCount":4,"slots":[{"x":0,"y":0,"w":0.498,"h":0.498,"rotation":0},{"x":0.502,"y":0,"w":0.498,"h":0.498,"rotation":0},{"x":0,"y":0.502,"w":0.498,"h":0.498,"rotation":0},{"x":0.502,"y":0.502,"w":0.498,"h":0.498,"rotation":0}]},{"id":"retro_olive_alternate","pageSpan":1,"photoCount":2,"slots":[{"x":0.045,"y":0.045,"w":0.91,"h":0.448,"rotation":0},{"x":0.045,"y":0.507,"w":0.91,"h":0.448,"rotation":0}]}],"covers":[{"id":"retro_olive_cover_a","pageSpan":1,"photoCount":1,"slots":[{"x":0.077,"y":0.055,"w":0.846,"h":0.86,"rotation":0}]},{"id":"retro_olive_cover_b","pageSpan":1,"photoCount":1,"slots":[{"x":0.12,"y":0.1,"w":0.8,"h":0.78,"rotation":0}]}]},{"id":"retro_diary","name":"Diario de domingo","description":"Una escena amplia y dos detalles.","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["natural","soft","clean"],"background":"#e8dfd1","sourceIds":["frame_original"],"collection":"retro_collage","visualRecipe":"none","collageFirst":true,"curated":true,"variants":[{"id":"retro_diary_collage","pageSpan":1,"photoCount":3,"slots":[{"x":0.055,"y":0.055,"w":0.89,"h":0.52,"rotation":0},{"x":0.055,"y":0.597,"w":0.434,"h":0.348,"rotation":0},{"x":0.511,"y":0.597,"w":0.434,"h":0.348,"rotation":0}]},{"id":"retro_diary_alternate","pageSpan":1,"photoCount":2,"slots":[{"x":0.075,"y":0.075,"w":0.4125,"h":0.85,"rotation":0},{"x":0.5125,"y":0.075,"w":0.4125,"h":0.85,"rotation":0}]}],"covers":[{"id":"retro_diary_cover_a","pageSpan":1,"photoCount":1,"slots":[{"x":0.081,"y":0.055,"w":0.838,"h":0.86,"rotation":0}]},{"id":"retro_diary_cover_b","pageSpan":1,"photoCount":1,"slots":[{"x":0.12,"y":0.1,"w":0.8,"h":0.78,"rotation":0}]}]},{"id":"retro_twilight","name":"Luz de tarde","description":"Díptico de cine, con márgenes oscuros.","priority":3,"initialWeight":5,"preferPurpose":["memory","story","showcase"],"preferVibe":["natural","soft","clean"],"background":"#342b28","sourceIds":["frame_original"],"collection":"retro_collage","visualRecipe":"none","collageFirst":true,"curated":true,"variants":[{"id":"retro_twilight_collage","pageSpan":1,"photoCount":2,"slots":[{"x":0.04,"y":0.04,"w":0.92,"h":0.454,"rotation":0},{"x":0.04,"y":0.506,"w":0.92,"h":0.454,"rotation":0}]},{"id":"retro_twilight_alternate","pageSpan":1,"photoCount":3,"slots":[{"x":0.04,"y":0.04,"w":0.92,"h":0.4,"rotation":0},{"x":0.04,"y":0.452,"w":0.45,"h":0.508,"rotation":0},{"x":0.502,"y":0.452,"w":0.458,"h":0.508,"rotation":0}]}],"covers":[{"id":"retro_twilight_cover_a","pageSpan":1,"photoCount":1,"slots":[{"x":0.085,"y":0.055,"w":0.83,"h":0.86,"rotation":0}]},{"id":"retro_twilight_cover_b","pageSpan":1,"photoCount":1,"slots":[{"x":0.12,"y":0.1,"w":0.8,"h":0.78,"rotation":0}]}]}],"version":"editorial-1","edition":"Editorial Library 02","libraryRevision":"premium-retro-v02","diversityPolicy":"Compare rendered geometry without photo IDs; preserve source crops and vary scale, anchor, density and graphic recipe."};window.FRAME_LOCATION_DATA_FILE="cities.0be9ecf4754b25cc.json";
;
/* Deterministic normalized paper edges, shared by DOM, crop editor and PNG. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FrameCuts=api})(typeof window!=='undefined'?window:this,function(){
 function points(cut){
  if(!cut)return [[0,0],[1,0],[1,1],[0,1]];
  if(cut.kind==='diagonal')return [[0,0],[.86,0],[1,.14],[1,1],[.14,1],[0,.86]];
  if(cut.kind==='notch')return [[0,0],[.83,0],[.83,.1],[1,.1],[1,1],[.1,1],[0,.9]];
  let seed=cut.seed>>>0;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const p=[],n=44,depth=.022;
  // Irregular spacing and shallow fibres keep the image dominant.
  for(let i=0;i<=n;i++)p.push([i/n,i===0||i===n?0:rnd()*depth]);
  if(cut.kind==='torn')for(let i=1;i<n;i++)p.push([1-rnd()*depth,i/n]);
  p.push([1,1]);for(let i=n-1;i>=0;i--)p.push([i/n,1-(i===0?0:rnd()*depth)]);
  if(cut.kind==='torn')for(let i=n-1;i>0;i--)p.push([rnd()*depth,i/n]);
  return p;
 }
 function css(cut){return cut?'polygon('+points(cut).map(p=>p.map(v=>(v*100).toFixed(4)+'%').join(' ')).join(',')+')':'none'}
 function path(ctx,cut,x,y,w,h){const p=points(cut);ctx.beginPath();ctx.moveTo(x+p[0][0]*w,y+p[0][1]*h);for(const q of p.slice(1))ctx.lineTo(x+q[0]*w,y+q[1]*h);ctx.closePath()}
 return {points,css,path};
});

;
/* One crop geometry for preview, gestures, thumbnails and PNG export. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FrameCrop=api})(typeof window!=='undefined'?window:this,function(){
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const ratio=l=>Number(l.photo?.aspect||l.photo?.width/l.photo?.height||l.photo?.w/l.photo?.h)||1;
  function geometry(l,w,h){
    const r=ratio(l),contain=l.fit==='contain',baseW=(contain?r>w/h:r<w/h)?w:h*r,baseH=baseW/r;
    const dw=baseW*(l.zoom||1),dh=baseH*(l.zoom||1),ex=Math.max(0,dw-w),ey=Math.max(0,dh-h);
    return {w:dw,h:dh,x:(w-dw)/2-clamp(l.offX||0,-50,50)*ex/100,y:(h-dh)/2-clamp(l.offY||0,-50,50)*ey/100,ex,ey};
  }
  function pan(l,w,h,dx,dy){const g=geometry(l,w,h);return {offX:g.ex?clamp((l.offX||0)-dx/g.ex*100,-50,50):0,offY:g.ey?clamp((l.offY||0)-dy/g.ey*100,-50,50):0}}
  function pinch(l,w,h,zoom,from,to){
    const old=geometry(l,w,h),next={...l,zoom:clamp(zoom,1,3)},g=geometry(next,w,h);
    const x=to.x-(from.x-old.x)/old.w*g.w,y=to.y-(from.y-old.y)/old.h*g.h;
    return {...next,offX:g.ex?clamp(((w-g.w)/2-x)/g.ex*100,-50,50):0,offY:g.ey?clamp(((h-g.h)/2-y)/g.ey*100,-50,50):0};
  }
  function imageElement(l,w,h){
    const box=document.createElement('div');box.className='photoClip';
    Object.assign(box.style,{position:'absolute',overflow:'hidden',width:w+'px',height:h+'px',transform:'rotate('+(l.rot||0)+'deg)'});
    if(l.frameCut)box.style.clipPath=FrameCuts.css(l.frameCut);
    if(l.frameBorder)box.style.outline=l.frameBorder*(w/l.w)+'px solid '+(l.frameBorderColor||'#161616');
    const im=document.createElement('img'),g=geometry(l,w,h);im.src=l.photo.url;im.alt=l.photo.name||'Foto seleccionada';im.draggable=false;
    Object.assign(im.style,{position:'absolute',maxWidth:'none',maxHeight:'none',width:g.w+'px',height:g.h+'px',left:g.x+'px',top:g.y+'px',objectFit:'fill'});
    box.append(im);return {box,im};
  }
  return {geometry,pan,pinch,imageElement};
});

;
/* Colors measured from image pixels; no hue rotation or synthetic tints. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FramePhotoColors=api})(typeof window!=='undefined'?window:this,function(){
 const hex=rgb=>'#'+rgb.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
 const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
 function cluster(rows,limit=8){
  const groups=[];
  for(const row of [...rows].sort((a,b)=>b.weight-a.weight)){
   const near=groups.find(g=>distance(g.rgb,row.rgb)<38);
   if(near)near.weight+=row.weight;else groups.push({...row,rgb:[...row.rgb]});
  }
  return groups.sort((a,b)=>b.weight-a.weight).slice(0,limit).map(g=>({rgb:g.rgb,hex:hex(g.rgb),weight:g.weight}));
 }
 function extract(data){
  const bins=new Map();let total=0;
  for(let i=0;i<data.length;i+=4){if(data[i+3]<200)continue;const rgb=[data[i],data[i+1],data[i+2]],key=rgb.map(v=>v>>4).join(',');
   let bin=bins.get(key);if(!bin){bin={rgb,weight:0};bins.set(key,bin)}bin.weight++;total++;
  }
  // Each representative is an observed RGB sample; mixed red/green never becomes invented yellow.
  const palette=cluster([...bins.values()].map(b=>({...b,weight:b.weight/Math.max(1,total)})));
  const dominant=palette.filter(c=>c.weight>=.03);return dominant.length?dominant:palette.slice(0,1);
 }
 function palette(photos){
  const unique=[...new Map(photos.filter(Boolean).map(p=>[p.id,p])).values()];
  return cluster(unique.flatMap(p=>(p.dominantColors||[]).map(c=>({...c,weight:c.weight/Math.max(1,unique.length)}))));
 }
 function pagePhotos(sl){return [...new Map(sl.layers.filter(l=>l.type==='img'&&!l.hidden).map(l=>[l.photo.id,l.photo])).values()]}
 function resolve(mode,photos,color,family){if(mode==='collection'&&/^#[\da-f]{6}$/i.test(family?.background||''))return family.background;if(mode==='custom'&&/^#[\da-f]{6}$/i.test(color||''))return color;if(mode==='white')return '#ffffff';if(mode==='black')return '#101012';return palette(photos)[0]?.hex||'#ffffff'}
 function ink(color){const rgb=color.match(/^#([\da-f]{6})$/i);const c=rgb?rgb[1].match(/../g).map(v=>parseInt(v,16)):(color.match(/\d+/g)||[255,255,255]).map(Number);return c[0]*.2126+c[1]*.7152+c[2]*.0722<135?'#f7f7f5':'#222222'}
 function paint(sl,color){sl.bg=color;sl.layers.forEach(l=>{if(l.frameCaption||l.frameLocation)l.color=ink(color);if(l.frameBorder)l.frameBorderColor=ink(color)})}
 function apply(project,{scope='page',mode='custom',color,index=project.currentSlide||0}){
  const catalog=typeof module==='object'&&module.exports?require('./template-catalog.json'):window.FRAME_TEMPLATE_CATALOG;
  const family=sl=>catalog?.families.find(f=>f.id===sl.frameFamily);
  if(scope==='all'){
   project.frameBackground=mode;project.frameBackgroundColor=mode==='custom'?color:null;
   project.slides.forEach(sl=>{delete sl.frameBackgroundOverride;paint(sl,resolve(mode,project.photos,color,family(sl)))});
  }else{const sl=project.slides[index];if(!sl)return;sl.frameBackgroundOverride={mode,color:mode==='custom'?color:null};paint(sl,resolve(mode,pagePhotos(sl),color,family(sl)))}
 }
 async function ensure(photos){
  for(const p of photos){if(p.dominantColors?.length)continue;
   try{const im=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=p.url});const cv=document.createElement('canvas');cv.width=cv.height=42;const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0,42,42);p.dominantColors=extract(ctx.getImageData(0,0,42,42).data)}catch{p.dominantColors=[]}
  }
 }
 return {extract,palette,pagePhotos,resolve,paint,apply,ensure,ink};
});

;
/* Original bytes belong to the saved project, not the lifetime of the browser.
 * Existing database/schema retained for backward compatibility. */
const FramePhotoStore = (() => {
  const DB = 'frame-director-db-v2', STORE = 'photos';
  function open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE, {keyPath: 'id'});
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('Photo storage is busy in another tab'));
    });
  }
  function transaction(db, mode, perform) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error || new Error('Photo storage aborted'));
      tx.onerror = event => reject(event.target.error || tx.error || new Error('Photo storage failed'));
      try { perform(tx.objectStore(STORE)); } catch (error) { tx.abort(); reject(error); }
    });
  }
  async function read(ids) {
    const db = await open(), rows = new Map();
    try {
      await transaction(db, 'readonly', store => {
        for (const id of new Set(ids)) {
          const request = store.get(id);
          request.onsuccess = () => { if (request.result) rows.set(id, request.result); };
        }
      });
      return rows;
    } finally { db.close(); }
  }
  async function prune(keepIds) {
    const db = await open(), keep = new Set(keepIds);
    try {
      // Key cursors never deserialize large, unrelated image buffers.
      await transaction(db, 'readwrite', store => {
        const request = store.openKeyCursor();
        request.onsuccess = () => {
          const cursor = request.result;
          if (!cursor) return;
          if (!keep.has(cursor.primaryKey)) store.delete(cursor.primaryKey);
          cursor.continue();
        };
      });
    } finally { db.close(); }
  }
  async function clear() {
    const db = await open();
    try { await transaction(db, 'readwrite', store => store.clear()); }
    finally { db.close(); }
  }
  async function put(files, photos) {
    if (files.length !== photos.length) throw new Error('File/photo count mismatch');
    const db = await open();
    try {
      // Materialize sequentially: WebKit rejects some picker-backed Files in IDB.
      for (let i = 0; i < files.length; i++) {
        const file = files[i], bytes = await file.arrayBuffer();
        await transaction(db, 'readwrite', store => store.put({id: photos[i].id, name: file.name, type: file.type, bytes}));
      }
    } finally { db.close(); }
  }
  async function originals(photos) {
    const rows = await read(photos.map(photo => photo.id));
    if (photos.some(photo => !rows.has(photo.id))) throw new Error('Saved originals are missing');
    return photos.map(photo => {
      const row = rows.get(photo.id);
      return new File([row.bytes || row.blob], row.name, {type: row.type || row.blob?.type || ''});
    });
  }
  async function restore(project) {
    const files = await originals(project.photos), urls = [];
    try {
      const restored = new Map(project.photos.map((photo, index) => {
        const url = URL.createObjectURL(files[index]); urls.push(url);
        return [photo.id, {...photo, name: files[index].name, url}];
      }));
      project.photos = project.photos.map(photo => restored.get(photo.id));
      project.slides.forEach(slide => slide.layers.forEach(layer => {
        if (layer.type === 'img' && restored.has(layer.photo?.id)) layer.photo = restored.get(layer.photo.id);
      }));
    } catch (error) { urls.forEach(url => URL.revokeObjectURL(url)); throw error; }
  }
  return {put, read, originals, restore, prune, clear};
})();
if (typeof module !== 'undefined' && module.exports) module.exports = FramePhotoStore;

;
/* One owner for the native picker and the complete import transaction.
 * Dependencies are injected so ordering and File identity can be regression tested.
 */
class PhotoImportController {
  constructor(ports) {
    this.ports = ports;
    this.pendingFiles = [];
    this.active = false;
    this.phase = 'idle';
    this.onChange = event => {
      // Copy File references before clearing the input. Never read a live FileList later.
      const files = Array.from(event.currentTarget.files || []);
      event.currentTarget.value = '';
      void this.filesSelected(files);
    };
    this.onCancel = () => { if (!this.active) this.transition('idle'); };
    ports.input.addEventListener('change', this.onChange);
    ports.input.addEventListener('cancel', this.onCancel);
    ports.input.disabled = false;
  }

  transition(phase) {
    this.phase = phase;
    this.ports.onPhase?.(phase, this.pendingFiles.length);
  }

  selectPhotos() {
    if (this.active || this.ports.isBlocked?.()) return;
    const input = this.ports.input;
    input.value = '';
    this.transition('selecting');
    // Stay in the original user gesture; no timer, promise or animation frame here.
    input.click();
  }

  async filesSelected(selection) {
    if (this.active || this.ports.isBlocked?.()) return false;
    const files = Array.from(selection);
    if (!files.length) { this.transition('idle'); return false; }
    this.active = true;
    this.pendingFiles = files;
    let photos = [];
    let checkpoint;
    try {
      this.ports.setBusy(true);
      this.transition('templates');
      // The template chooser mounts synchronously and retains File references.
      const brief = await this.ports.requestTemplate(files);
      if (!brief) return false;
      this.transition('analysis');
      this.ports.showProgress('Analizando tus fotos…');
      await this.ports.yieldToPaint();
      photos = await this.ports.analyzePhotos(files, message => this.ports.showProgress(message), brief);
      if (photos.length !== files.length) throw new Error('Incomplete photo analysis');
      checkpoint = this.ports.checkpoint();
      this.transition('commit');
      this.ports.commitPhotos(photos, brief);
      this.transition('storyboard');
      this.ports.showProgress('Generando storyboard…');
      await this.ports.yieldToPaint();
      this.ports.generateStoryboard();
      this.transition('render');
      this.ports.render();
      // Files are paired with analysis results by index, never with mutable S.photos.
      await this.ports.persistPhotos(files, photos);
      this.ports.onSuccess(photos.length);
      this.transition('complete');
      return true;
    } catch (error) {
      if (checkpoint !== undefined) this.ports.rollback(checkpoint);
      this.ports.releasePhotos(photos);
      this.transition('error');
      this.ports.onError(error);
      return false;
    } finally {
      this.pendingFiles = [];
      this.active = false;
      this.ports.hideProgress();
      this.ports.setBusy(false);
      this.transition('idle');
    }
  }
}

if (typeof module !== 'undefined' && module.exports) module.exports = PhotoImportController;

;
/* Local EXIF + nearby locality lookup. No coordinates leave the device. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FramePhotoLocation=api})(typeof window==='undefined'?globalThis:window,()=>{
  const clean=value=>String(value||'').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,80);
  const valid=p=>p&&typeof p.latitude==='number'&&typeof p.longitude==='number'&&Number.isFinite(p.latitude)&&Number.isFinite(p.longitude)&&Math.abs(p.latitude)<=90&&Math.abs(p.longitude)<=180;
  function distance(a,b){const r=Math.PI/180,lat=(b.latitude-a.latitude)*r,lon=(b.longitude-a.longitude)*r;const x=Math.sin(lat/2)**2+Math.cos(a.latitude*r)*Math.cos(b.latitude*r)*Math.sin(lon/2)**2;return 6371*2*Math.asin(Math.sqrt(Math.min(1,x)))}
  function nearest(point,cities){
    if(!valid(point))return null;
    let best=null,km=30;
    for(const city of cities){if(Math.abs(city[2]-point.latitude)>.28)continue;const d=distance(point,{latitude:city[2],longitude:city[3]});if(d<km){best=city;km=d}}
    return best?{name:best[0],country:best[1],distanceKm:Math.round(km*10)/10,approximate:true}:null;
  }
  async function read(file,parser){try{const p=await parser.gps(file);return valid(p)?{latitude:p.latitude,longitude:p.longitude}:null}catch{return null}}
  let dataPromise;
  const assetBase=typeof document!=='undefined'?(document.currentScript?.src||document.baseURI):null;
  async function catalog(){
    if(!dataPromise)dataPromise=(async()=>{
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
      try{const url=new URL('../locations/'+window.FRAME_LOCATION_DATA_FILE,assetBase);const response=await fetch(url,{signal:controller.signal});if(!response.ok)throw Error('Locality catalog unavailable');return await response.json()}finally{clearTimeout(timer)}
    })().catch(error=>{dataPromise=null;throw error});
    return dataPromise;
  }
  async function enrich(files,photos,progress,parser,load=catalog){
    const points=[];
    for(let i=0;i<files.length;i++){progress?.(`Leyendo locaciones… ${i+1}/${files.length}`);points.push(await read(files[i],parser));photos[i].locationScanned=true}
    if(!points.some(Boolean))return;
    try{const cities=await load();photos.forEach((p,i)=>{p.location=nearest(points[i],cities)})}catch{photos.forEach((p,i)=>{p.locationStatus='catalog-unavailable';if(points[i])p.locationScanned=false})}
  }
  async function enrichSaved(photos,progress,parser,store,load=catalog){
    const pending=photos.filter(photo=>!photo.locationScanned);
    for(let i=0;i<pending.length;i++){
      const photo=pending[i];progress?.(`Leyendo locaciones… ${i+1}/${pending.length}`);
      let file;
      try{file=(await store.originals([photo]))[0]}catch{const response=await fetch(photo.url);if(!response.ok)throw Error('Photo original unavailable');file=await response.blob()}
      await enrich([file],[photo],null,parser,load);
    }
    return summarize(photos);
  }
  function summarize(photos){
    const places=new Map();let matched=0;
    for(const p of photos){const l=p.location;if(!l?.name)continue;matched++;const key=l.name+'|'+l.country;const entry=places.get(key)||{...l,count:0};entry.count++;places.set(key,entry)}
    const ordered=[...places.values()].sort((a,b)=>b.count-a.count);
    let text='';
    if(ordered.length===1){const l=ordered[0];let country=l.country;try{country=new Intl.DisplayNames(['es'],{type:'region'}).of(l.country)}catch{}text=(l.distanceKm>5?'Cerca de ':'')+l.name+' · '+country}
    else if(ordered.length)text=ordered.slice(0,2).map(l=>l.name).join(' · ')+(ordered.length>2?` · +${ordered.length-2} lugares`:'');
    return {text:clean(text),matched,total:photos.length,places:ordered.length};
  }
  function settings(brief,photos){const summary=summarize(photos),manual=clean(brief?.locationText);return {enabled:brief?.location==='yes',position:['first','middle','last'].includes(brief?.locationPosition)?brief.locationPosition:'last',source:manual?'manual':'gps',...summary,text:manual||summary.text}}
  function index(position,length){return position==='first'?0:position==='middle'?Math.floor((length-1)/2):length-1}
  function transform(sl,k,dx,dy){
    for(const l of sl.layers){l.x=l.x*k+dx;l.y=l.y*k+dy;if(Number.isFinite(l.w))l.w*=k;if(Number.isFinite(l.h))l.h*=k;if(Number.isFinite(l.size))l.size*=k}
    const r=sl.frameCaptionRegion;if(r){r.x=r.x*k+dx/340;r.y=r.y*k+dy/(sl.frameFormat==='1:1'?340:sl.frameFormat==='9:16'?340*16/9:425);r.w*=k;if(r.h)r.h*=k}
  }
  function strip(slides){for(const sl of slides){sl.layers=sl.layers.filter(l=>!l.frameLocation);const space=sl.frameLocationSpace;if(space){transform(sl,1/space.k,-space.dx/space.k,-space.dy/space.k);delete sl.frameLocationSpace}}}
  function bounds(sl){let bottom=sl.frameFormat==='1:1'?340:sl.frameFormat==='9:16'?340*16/9:425;for(const l of sl.layers){if(l.hidden)continue;const h=l.type==='text'?l.size*Math.max(1,Math.ceil(l.text.length/Math.max(1,l.w/(l.size*.6)))):l.h;const a=(l.rot||0)*Math.PI/180;bottom=Math.max(bottom,l.y+h/2+Math.abs(l.w*Math.sin(a))/2+Math.abs(h*Math.cos(a))/2)}return bottom}
  function decorate(slides,config,ink){
    const selected=slides[index(config?.position,slides.length)],key=JSON.stringify([config?.enabled,config?.text,config?.position]);
    const existing=slides.flatMap(sl=>sl.layers.filter(l=>l.frameLocation).map(l=>({sl,l})));
    if(config?.enabled&&clean(config.text)&&existing.length===1&&existing[0].sl===selected&&selected.frameLocationKey===key){existing[0].l.color=ink(selected.bg);return}
    // Always remove the previous reservation first; regenerating never accumulates shrinkage.
    strip(slides);
    if(!config?.enabled||!clean(config.text)||!slides.length)return;
    const target=slides[index(config.position,slides.length)];
    const group=target.storySpan?slides.filter(sl=>sl.storySpan?.photoId===target.storySpan.photoId):[target];
    const H=target.frameFormat==='1:1'?340:target.frameFormat==='9:16'?340*16/9:425;
    const k=Math.min(.89,(H-49)/Math.max(...group.map(bounds))),dx=170*(1-k),dy=6;
    for(const sl of group){transform(sl,k,dx,dy);sl.frameLocationSpace={k,dx,dy}}
    const lines=[];let line='';for(const word of clean(config.text).split(' ')){for(const part of word.match(/.{1,36}/gu)||[]){if(line&&line.length+part.length+1>36){lines.push(line);line=''}line+=(line?' ':'')+part}}if(line)lines.push(line);
    const text=lines.slice(0,3).join('\n'),size=7.5;
    target.frameLocationKey=key;
    target.layers.push({id:'frame-location-'+target.id,type:'text',text,x:24,y:H-30,w:292,size,color:ink(target.bg),font:'mono',weight:400,rot:0,z:45,hidden:false,locked:true,frameLocation:true});
  }
  return {read,enrich,enrichSaved,nearest,distance,summarize,settings,index,strip,decorate,clean};
});

;
/* Adapt the published MediaPipe JS contract, plus older serialized proto boxes. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FrameFaceGeometry = api;
})(typeof window !== 'undefined' ? window : globalThis, () => {
  const clamp = n => Math.max(0, Math.min(1, n));
  function box(detection) {
    const js = detection?.boundingBox;
    const b = js || detection?.locationData?.relativeBoundingBox || detection?.relativeBoundingBox;
    if (!b || ![b.width, b.height].every(Number.isFinite)) return null;
    const left = js ? js.xCenter - b.width / 2 : b.xMin ?? b.x;
    const top = js ? js.yCenter - b.height / 2 : b.yMin ?? b.y;
    if (![left, top].every(Number.isFinite) || b.width <= 0 || b.height <= 0) return null;
    const x = clamp(left), y = clamp(top), w = clamp(left + b.width) - x, h = clamp(top + b.height) - y;
    if (w < .02 || h < .02) return null;
    return {x, y, w, h, score: Number(detection.score?.[0] ?? detection.score ?? 0)};
  }
  return {box};
});

;
const FramePhotoAnalysis = (() => {
const FACE_CDN='https://cdn.jsdelivr.net/npm/@mediapipe/face_detection@0.4.1646425229/';
function loadScriptOnce(src){return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('Face detector load timed out')),8000);const res=()=>{clearTimeout(timer);resolve()};const rej=e=>{clearTimeout(timer);reject(e)};const existing=[...document.scripts].find(s=>s.src===src);if(existing){if(existing.dataset.ready==='1'||window.FaceDetection)return res();existing.addEventListener('load',res,{once:true});existing.addEventListener('error',rej,{once:true});return}const s=document.createElement('script');s.src=src;s.async=true;s.onload=()=>{s.dataset.ready='1';res()};s.onerror=rej;document.head.appendChild(s)})}
function loadPhoto(url){return loadImage(url)}
let detectorPromise=null;
function getFaceDetector(){if(detectorPromise)return detectorPromise;detectorPromise=(async()=>{try{await loadScriptOnce(FACE_CDN+'face_detection.js');if(!window.FaceDetection)return null;const fd=new FaceDetection({locateFile:f=>FACE_CDN+f});fd.setOptions({model:'short',minDetectionConfidence:.52});let pending=null;fd.onResults(r=>{if(pending){const fn=pending;pending=null;fn(r)}});fd.__frameSend=image=>new Promise(resolve=>{if(fd.__frameUnavailable){resolve(null);return}const timer=setTimeout(()=>{pending=null;fd.__frameUnavailable=true;resolve(null)},2800);pending=r=>{clearTimeout(timer);resolve(r)};Promise.resolve(fd.send({image})).catch(()=>{clearTimeout(timer);pending=null;fd.__frameUnavailable=true;resolve(null)})});return fd}catch(e){console.warn('face detector unavailable',e);return null}})();return detectorPromise}
const boxFromDetection=d=>FrameFaceGeometry.box(d);
function unionFaces(faces){if(!faces.length)return null;const x1=Math.min(...faces.map(f=>f.x)),y1=Math.min(...faces.map(f=>f.y)),x2=Math.max(...faces.map(f=>f.x+f.w)),y2=Math.max(...faces.map(f=>f.y+f.h));return{x:x1,y:y1,w:x2-x1,h:y2-y1,cx:(x1+x2)/2,cy:(y1+y2)/2}}
async function enrichComposition(p){let im,cv;try{im=await loadPhoto(p.url);p.width=im.naturalWidth||im.width;p.height=im.naturalHeight||im.height;if(p.width&&p.height)p.aspect=p.width/p.height;const max=512,scale=Math.min(1,max/Math.max(p.width||1,p.height||1));cv=document.createElement('canvas');cv.width=Math.max(1,Math.round((p.width||1)*scale));cv.height=Math.max(1,Math.round((p.height||1)*scale));cv.getContext('2d',{willReadFrequently:false}).drawImage(im,0,0,cv.width,cv.height);const fd=await getFaceDetector();let faces=[];p.faceAnalysisStatus='unavailable';if(fd?.__frameSend){const r=await fd.__frameSend(cv);p.faceAnalysisStatus=r?'ready':'unavailable';faces=(r?.detections||[]).map(boxFromDetection).filter(Boolean).filter(f=>f.score===0||f.score>=.45)}p.faces=faces;p.faceCount=faces.length;p.faceUnion=unionFaces(faces);p.faceCenter=p.faceUnion?{x:p.faceUnion.cx,y:p.faceUnion.cy}:null;p.hasFaces=faces.length>0;return p}catch(e){console.warn('composition analysis',p?.name,e);p.faceAnalysisStatus='unavailable';p.faces=p.faces||[];p.faceCount=p.faces.length;p.faceUnion=unionFaces(p.faces);return p}finally{if(cv)cv.width=cv.height=0;im?.removeAttribute?.('src')}}

async function analyzePhotos(files, progress, brief) {
  if(detectorPromise){const previous=await detectorPromise;if(!previous||previous.__frameUnavailable){previous?.close?.();detectorPromise=null}}
  const photos = new Array(files.length), urls = [];
  let next = 0, done = 0, failure = null;
  async function worker() {
    while (next < files.length && !failure) {
      const i = next++, file = files[i];
      try {
        const url = URL.createObjectURL(file); urls.push(url);
        photos[i] = await analyzePhoto({id:uid(), name:file.name, url,
          sourceSize:file.size, sourceType:file.type, sourceLastModified:file.lastModified});
      } catch (error) { failure = error; }
      progress(`Analizando tus fotos… ${++done}/${files.length}`);
      await new Promise(resolve => setTimeout(resolve, 0));
    }
  }
  try {
    await Promise.all(Array.from({length:Math.min(3,files.length)}, worker));
    if (failure) throw failure;
    if(brief?.location==='yes'&&!FramePhotoLocation.clean(brief.locationText))await FramePhotoLocation.enrich(files,photos,progress,window.exifr);
    for (let i = 0; i < photos.length; i++) {
      progress(`Leyendo composición… ${i+1}/${photos.length}`);
      await enrichComposition(photos[i]);
      await new Promise(resolve => setTimeout(resolve, 0));
    }
    return photos;
  } catch (error) {
    urls.forEach(url => URL.revokeObjectURL(url));
    throw error;
  }
}
return {analyzePhotos};
})();

;
(()=>{
  const INTERACTION_VERSION='Interaction v1';
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const dist=(a,b)=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
  const angle=(a,b)=>Math.atan2(b.clientY-a.clientY,b.clientX-a.clientX);
  const mid=(a,b)=>({x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2});
  const sc=()=>framePreviewWidth()/340;
  let gestureActive=false;

  const style=document.createElement('style');
  style.textContent=`
    :root{--tap:rgba(255,255,255,.08);--spring:cubic-bezier(.2,.85,.2,1)}
    button,.choice,.pill,.tool,.thumb{touch-action:manipulation}
    button{min-height:44px;transition:transform .12s ease,opacity .12s ease,background .16s ease}
    button:active,.choice:active,.pill:active,.tool:active,.thumb:active{transform:scale(.96);opacity:.86}
    .pill{min-height:38px;display:inline-flex;align-items:center;justify-content:center}
    .tool{min-height:58px}.tool .ico{transition:transform .16s var(--spring)}.tool:active .ico{transform:scale(.86)}
    .toolbar{scroll-snap-type:x proximity;padding-bottom:14px}.toolbar .pill{scroll-snap-align:start}
    .canvasWrap{scroll-behavior:auto;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}
    .slide{transition:transform .24s var(--spring),box-shadow .24s ease,filter .24s ease}
    .slide.isCurrent{transform:scale(1);box-shadow:0 28px 70px rgba(0,0,0,.5)}
    .slide:not(.isCurrent){transform:scale(.985)}
    .sel{outline:2px solid rgba(255,255,255,.9)!important;outline-offset:3px!important}
    .imgLayer,.textLayer{will-change:transform,left,top,object-position,font-size}
    .imgLayer.isManipulating,.textLayer.isManipulating{outline:2px solid rgba(255,255,255,.95)!important;outline-offset:4px!important}
    .interactionScrim{position:fixed;inset:0;z-index:74;background:rgba(0,0,0,.32);backdrop-filter:blur(4px);opacity:0;pointer-events:none;transition:opacity .2s ease}
    .interactionScrim.on{opacity:1;pointer-events:auto}
    .sheet{z-index:80;transition:transform .28s var(--spring)!important;will-change:transform}
    .sheet.dragging{transition:none!important}
    .grab{height:5px!important;width:42px!important;background:#4a4a52!important;cursor:grab}
    .sheetTop{position:sticky;top:0;background:#141417;z-index:2;padding-top:2px}
    .snapGuide{position:absolute;z-index:230;pointer-events:none;background:rgba(140,214,255,.95);opacity:0;transition:opacity .08s ease}
    .snapGuide.v{top:0;bottom:0;width:1px;left:50%}.snapGuide.h{left:0;right:0;height:1px;top:50%}.snapGuide.on{opacity:1}
    .contextBar{position:fixed;left:50%;transform:translateX(-50%) translateY(8px);bottom:calc(164px + env(safe-area-inset-bottom));z-index:65;display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:999px;background:rgba(22,22,26,.88);border:1px solid rgba(255,255,255,.09);backdrop-filter:blur(22px);box-shadow:0 14px 40px rgba(0,0,0,.32);opacity:0;pointer-events:none;transition:.2s var(--spring);font-size:10px;color:#d6d6dc;white-space:nowrap}
    .contextBar.on{opacity:1;transform:translateX(-50%) translateY(0)}
    .contextBar b{color:#fff}.contextBar .dotx{width:6px;height:6px;border-radius:50%;background:#fff}
    .pager{position:fixed;right:18px;bottom:calc(166px + env(safe-area-inset-bottom));z-index:64;padding:6px 9px;border-radius:999px;background:rgba(16,16,19,.72);border:1px solid rgba(255,255,255,.07);backdrop-filter:blur(18px);font-size:10px;color:#aaaab2;transition:.18s ease}
    .photoModeMini{display:flex;gap:6px;margin-top:10px}.photoModeMini button{flex:1;min-height:42px;border:1px solid #2c2c32;border-radius:14px;background:#0d0d10;font-size:11px}.photoModeMini button.on{background:#efeff1;color:#111;border-color:#efeff1}
    body.gestureLock .canvasWrap{overflow-x:hidden!important;scroll-snap-type:none!important}
    body.sheetOpen .dock{transform:translateY(10px);opacity:.25;pointer-events:none;transition:.2s ease}
    body.sheetOpen .filmstrip{opacity:.18;pointer-events:none;transition:.2s ease}
  `;
  document.head.appendChild(style);

  const scrim=document.createElement('div'); scrim.className='interactionScrim'; document.body.appendChild(scrim);
  const context=document.createElement('div'); context.className='contextBar'; context.innerHTML='<span class="dotx"></span><b>Seleccionado</b><span id="contextText"></span>'; document.body.appendChild(context);
  const pager=document.createElement('div'); pager.className='pager'; document.body.appendChild(pager);

  function updateSheetState(){
    const any=$$('.sheet.on').length>0;
    scrim.classList.toggle('on',any); document.body.classList.toggle('sheetOpen',any);
  }
  scrim.addEventListener('click',()=>{closeSheets();updateSheetState()});
  const mo=new MutationObserver(updateSheetState); $$('.sheet').forEach(s=>mo.observe(s,{attributes:true,attributeFilter:['class']}));

  function wireSheet(sheet){
    const grab=sheet.querySelector('.grab'); if(!grab||grab.dataset.interactionBound)return; grab.dataset.interactionBound='1';
    let sy=0,dy=0,dragging=false;
    const begin=e=>{const t=e.touches?.[0]; if(!t)return; sy=t.clientY;dy=0;dragging=true;sheet.classList.add('dragging')};
    const move=e=>{if(!dragging)return; const t=e.touches?.[0]; if(!t)return; dy=Math.max(0,t.clientY-sy); if(dy>0){e.preventDefault();sheet.style.transform=`translateY(${dy}px)`}};
    const end=()=>{if(!dragging)return;dragging=false;sheet.classList.remove('dragging');sheet.style.transform='';if(dy>86){sheet.classList.remove('on');updateSheetState()}}
    grab.addEventListener('touchstart',begin,{passive:true}); grab.addEventListener('touchmove',move,{passive:false}); grab.addEventListener('touchend',end,{passive:true});
  }
  function wireAllSheets(){$$('.sheet').forEach(wireSheet);updateSheetState()}
  wireAllSheets();

  const _openSheet=openSheet; openSheet=function(id){_openSheet(id); requestAnimationFrame(()=>{wireAllSheets();updateSheetState()})};
  const _closeSheets=closeSheets; closeSheets=function(){_closeSheets();requestAnimationFrame(updateSheetState)};

  function updatePager(){
    pager.textContent=`${String((S.currentSlide||0)+1).padStart(2,'0')} / ${String(Math.max(1,S.slides.length)).padStart(2,'0')}`;
    $$('.slide').forEach((el,i)=>el.classList.toggle('isCurrent',i===S.currentSlide));
  }
  const _renderFilmstrip=renderFilmstrip; renderFilmstrip=function(){_renderFilmstrip();updatePager()};
  const _goToSlide=goToSlide; goToSlide=function(i){_goToSlide(i);updatePager()};

  function setSelected(slideI,id,type){
    S.currentSlide=slideI; S.selected=id; S.selectedType=type;
    S.slides[slideI]?.layers.find(x=>x.id===id);
    $('#contextText').textContent=type==='img'?(S.photoEditMode==='move'?'Foto · mover marco':'Foto · reencuadrar'):'Texto · mover / pellizcar';
    context.classList.add('on'); clearTimeout(context._t); context._t=setTimeout(()=>context.classList.remove('on'),1800);
    renderFilmstrip(); renderSheets(); saveProject();
  }

  function ensureGuides(slide){
    if(!slide.querySelector('.snapGuide.v')){const v=document.createElement('div');v.className='snapGuide v';slide.appendChild(v);const h=document.createElement('div');h.className='snapGuide h';slide.appendChild(h)}
    return {v:slide.querySelector('.snapGuide.v'),h:slide.querySelector('.snapGuide.h')};
  }
  function lockCanvas(on){gestureActive=on;document.body.classList.toggle('gestureLock',on)}

  bindObjects=function(){
    $$('.textLayer').forEach(bindTextDirect);
    $$('.imgLayer').forEach(bindImgDirect);
  };

  function bindTextDirect(el){
    if(el.dataset.directBound)return; el.dataset.directBound='1';
    const slideI=+el.dataset.slide,id=el.dataset.id;
    let st=null,moved=false;
    el.addEventListener('touchstart',e=>{
      const l=S.slides[slideI]?.layers.find(x=>x.id===id); if(!l)return;
      setSelected(slideI,id,'text');
      if(l.locked){toast('Texto bloqueado');return}
      lockCanvas(true); el.classList.add('isManipulating'); moved=false;
      if(e.touches.length===1){const t=e.touches[0];st={mode:'drag',sx:t.clientX,sy:t.clientY,bx:l.x,by:l.y}}
      else if(e.touches.length>=2){const a=e.touches[0],b=e.touches[1],m=mid(a,b);st={mode:'pinch',sd:dist(a,b),sa:angle(a,b),ss:l.size,sr:l.rot,sx:m.x,sy:m.y,bx:l.x,by:l.y}}
    },{passive:true});
    el.addEventListener('touchmove',e=>{
      if(!st)return; const l=S.slides[slideI]?.layers.find(x=>x.id===id);if(!l||l.locked)return; e.preventDefault(); moved=true; const scale=sc(); const slide=el.closest('.slide'),g=ensureGuides(slide);
      if(e.touches.length>=2){const a=e.touches[0],b=e.touches[1],m=mid(a,b); if(st.mode!=='pinch'){st={mode:'pinch',sd:dist(a,b),sa:angle(a,b),ss:l.size,sr:l.rot,sx:m.x,sy:m.y,bx:l.x,by:l.y}}; l.size=clamp(st.ss*(dist(a,b)/Math.max(1,st.sd)),14,160); l.rot=st.sr+(angle(a,b)-st.sa)*180/Math.PI; l.x=st.bx+(m.x-st.sx)/scale; l.y=st.by+(m.y-st.sy)/scale; }
      else {const t=e.touches[0];l.x=st.bx+(t.clientX-st.sx)/scale;l.y=st.by+(t.clientY-st.sy)/scale}
      const cx=l.x+l.w/2, cy=l.y+l.size*.48; const snapX=Math.abs(cx-170)<7, snapY=Math.abs(cy-imgSize()[1]/2)<7; if(snapX)l.x=170-l.w/2;if(snapY)l.y=imgSize()[1]/2-l.size*.48;g.v.classList.toggle('on',snapX);g.h.classList.toggle('on',snapY);
      el.style.left=(l.x*scale)+'px';el.style.top=(l.y*scale)+'px';el.style.fontSize=(l.size*scale)+'px';el.style.transform=`rotate(${l.rot}deg)`;
    },{passive:false});
    const finish=()=>{if(!st)return;st=null;lockCanvas(false);el.classList.remove('isManipulating');const slide=el.closest('.slide');slide?.querySelectorAll('.snapGuide').forEach(g=>g.classList.remove('on'));saveProject();renderFilmstrip()};
    el.addEventListener('touchend',finish,{passive:true});el.addEventListener('touchcancel',finish,{passive:true});
    el.addEventListener('click',e=>{if(moved){moved=false;e.preventDefault();e.stopPropagation();return}setSelected(slideI,id,'text');renderStage();renderTextSheet();openSheet('#textSheet')});
    el.addEventListener('dblclick',()=>{setSelected(slideI,id,'text');renderStage();renderTextSheet();openSheet('#textSheet');setTimeout(()=>$('#textInput')?.focus(),80)});
  }

  function bindImgDirect(el){
    if(el.dataset.directBound)return; el.dataset.directBound='1';
    const slideI=+el.dataset.slide,id=el.dataset.id;
    let st=null,moved=false;
    el.addEventListener('touchstart',e=>{
      const l=S.slides[slideI]?.layers.find(x=>x.id===id); if(!l)return;
      setSelected(slideI,id,'img');
      if(l.locked){toast('Foto bloqueada');return}
      lockCanvas(true); el.classList.add('isManipulating');moved=false;
      if(e.touches.length===1){const t=e.touches[0];st={mode:'drag',sx:t.clientX,sy:t.clientY,bx:l.x,by:l.y,boX:l.offX,boY:l.offY}}
      else if(e.touches.length>=2){const a=e.touches[0],b=e.touches[1],m=mid(a,b);st={mode:'pinch',sd:dist(a,b),sz:l.zoom,sx:m.x,sy:m.y,bx:l.x,by:l.y,boX:l.offX,boY:l.offY}}
    },{passive:true});
    el.addEventListener('touchmove',e=>{
      if(!st)return; const l=S.slides[slideI]?.layers.find(x=>x.id===id);if(!l||l.locked)return;e.preventDefault();moved=true;const scale=sc();
      if(e.touches.length>=2){const a=e.touches[0],b=e.touches[1],m=mid(a,b);if(st.mode!=='pinch')st={mode:'pinch',sd:dist(a,b),sz:l.zoom,sx:m.x,sy:m.y,bx:l.x,by:l.y,boX:l.offX,boY:l.offY};l.zoom=clamp(st.sz*(dist(a,b)/Math.max(1,st.sd)),1,3);if(S.photoEditMode==='move'){l.x=st.bx+(m.x-st.sx)/scale;l.y=st.by+(m.y-st.sy)/scale}else{l.offX=clamp(st.boX+(m.x-st.sx)*.12,-48,48);l.offY=clamp(st.boY+(m.y-st.sy)*.12,-48,48)}}
      else {const t=e.touches[0],dx=t.clientX-st.sx,dy=t.clientY-st.sy;if(S.photoEditMode==='move'){l.x=st.bx+dx/scale;l.y=st.by+dy/scale}else{l.offX=clamp(st.boX+dx*.12,-48,48);l.offY=clamp(st.boY+dy*.12,-48,48)}}
      el.style.left=(l.x*scale)+'px';el.style.top=(l.y*scale)+'px';el.style.transform=`rotate(${l.rot}deg) scale(${l.zoom})`;el.style.objectPosition=`${50+l.offX}% ${50+l.offY}%`;
      const zr=$('#zoomRange');if(zr&&S.selected===id)zr.value=l.zoom;
      $('#contextText').textContent=S.photoEditMode==='move'?'Foto · mover marco':'Foto · reencuadrar';
    },{passive:false});
    const finish=()=>{if(!st)return;st=null;lockCanvas(false);el.classList.remove('isManipulating');saveProject();renderFilmstrip()};
    el.addEventListener('touchend',finish,{passive:true});el.addEventListener('touchcancel',finish,{passive:true});
    el.addEventListener('click',e=>{if(moved){moved=false;e.preventDefault();e.stopPropagation();return}setSelected(slideI,id,'img');renderStage();renderPhotoSheet();openSheet('#photoSheet')});
    el.addEventListener('dblclick',()=>{const l=S.slides[slideI]?.layers.find(x=>x.id===id);if(!l)return;pushHistory();l.zoom=1;l.offX=0;l.offY=0;renderStage();renderPhotoSheet();saveProject();toast('Encuadre reiniciado')});
  }

  const photoSheet=$('#photoSheet');
  if(photoSheet && !$('#interactionModeMini')){
    const mini=document.createElement('div');mini.className='photoModeMini';mini.id='interactionModeMini';mini.innerHTML='<button data-pmode="crop">Reencuadrar</button><button data-pmode="move">Mover marco</button>';
    const hint=photoSheet.querySelector('.hint');(hint||photoSheet.querySelector('.grid3'))?.insertAdjacentElement('beforebegin',mini);
    mini.onclick=e=>{const b=e.target.closest('[data-pmode]');if(!b)return;S.photoEditMode=b.dataset.pmode;syncPhotoModes();$('#contextText').textContent=S.photoEditMode==='move'?'Foto · mover marco':'Foto · reencuadrar';toast(S.photoEditMode==='move'?'Ahora mueves el marco':'Ahora reencuadras la foto')};
  }
  function syncPhotoModes(){$$('#interactionModeMini [data-pmode]').forEach(b=>b.classList.toggle('on',b.dataset.pmode===S.photoEditMode));$('#moveModeBtn')?.classList.toggle('on',S.photoEditMode==='move');$('#cropModeBtn')?.classList.toggle('on',S.photoEditMode==='crop')}
  $('#moveModeBtn')?.addEventListener('click',()=>{S.photoEditMode='move';syncPhotoModes()});$('#cropModeBtn')?.addEventListener('click',()=>{S.photoEditMode='crop';syncPhotoModes()});

  let dragThumb=null;
  $('#filmstrip')?.addEventListener('touchstart',e=>{const th=e.target.closest('.thumb');if(!th)return;dragThumb={el:th,sx:e.touches[0].clientX,scroll:$('#filmstrip').scrollLeft}}, {passive:true});
  $('#filmstrip')?.addEventListener('touchmove',e=>{if(!dragThumb)return;const dx=e.touches[0].clientX-dragThumb.sx;if(Math.abs(dx)>6)$('#filmstrip').scrollLeft=dragThumb.scroll-dx},{passive:true});
  $('#filmstrip')?.addEventListener('touchend',()=>dragThumb=null,{passive:true});

  $('#textInput')?.addEventListener('focus',()=>setTimeout(()=>$('#textSheet')?.scrollIntoView({block:'end',behavior:'smooth'}),120));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSheets();updateSheetState()}});

  FrameLifecycle.on('afterRender',()=>{wireAllSheets();updatePager();syncPhotoModes()});
  renderStage();renderFilmstrip();wireAllSheets();updatePager();syncPhotoModes();
  toast('Interacción refinada');
})();
;
(()=>{
const PREF='frame_speed_prefs_v1';
const css=document.createElement('style');css.textContent=`
.quickbar{display:grid;grid-template-columns:1fr 1.22fr;gap:8px;padding:0 16px 10px}.quickbar button{min-height:42px;padding:0 12px;border-radius:999px;border:1px solid #292930;background:#121215;font-size:11px;font-weight:750}.quickbar .newDesign{background:#f2f2f4;color:#09090b;border-color:#f2f2f4}.quickbar.busy{pointer-events:none}.quickbar.busy button{opacity:.42}.speedHidden{display:none!important}.fastToastAction{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:110;background:#f4f4f5;color:#09090b;padding:9px 13px;border-radius:999px;font-size:11px;font-weight:750;box-shadow:0 12px 40px rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:.18s}.fastToastAction.on{opacity:1;pointer-events:auto}.studioTop{padding-bottom:5px}.studioTop h1{font-size:31px!important}.emptyQuick{display:none;margin:72px 22px 0;text-align:center}.emptyQuick.on{display:block}.emptyQuick .emptyIcon{width:62px;height:62px;margin:0 auto 18px;border-radius:22px;border:1px solid #292930;display:grid;place-items:center;font-size:27px;background:#111114}.emptyQuick b{display:block;font-size:19px}.emptyQuick small{display:block;color:#73737c;margin:8px auto 20px;max-width:245px;line-height:1.45}.emptyQuick button{min-height:48px;padding:0 22px;border:0;border-radius:999px;background:#f4f4f5;color:#0b0b0d;font-weight:800}.emptyQuick button:disabled{opacity:.55}.emptyStateFast .quickbar,.emptyStateFast #controlBar,.emptyStateFast .canvasWrap,.emptyStateFast .filmstrip,.emptyStateFast .pager,.emptyStateFast .dock{display:none!important}.emptyStateFast .studioTop #modeLabel{display:none}.emptyStateFast .studioTop{border-bottom:0!important}
.app{padding-top:0}.nav{height:calc(58px + env(safe-area-inset-top));padding-top:env(safe-area-inset-top)}.nav .persistentExport{min-height:44px;background:#efeee8;color:#111;border-color:#efeee8;font-weight:700;padding:0 14px}.nav .persistentExport:disabled{opacity:.45}
.locationPrompt{margin-top:13px}.locationManual{display:block;font-size:11px;margin:12px 0 6px;color:#bbb}#briefLocationText,#locationText{width:100%;box-sizing:border-box;min-height:44px;border:1px solid #34343a;background:#0d0d10;color:#eee;border-radius:10px;padding:10px;font-size:16px}.locationHint{font-size:11px;line-height:1.5;color:#999;margin:8px 0 0}.locationHint a{color:inherit}.locationControls{padding:6px 0 10px}.locationControls label{display:block;margin:8px 0}.locationControls select{width:100%}.frameBriefCard [hidden]{display:none!important}
`;document.head.appendChild(css);
let prefs={};try{prefs=JSON.parse(localStorage.getItem(PREF)||'{}')}catch(e){}
const studio=$('#studioScreen'),top=studio?.querySelector('.studioTop');
const qb=document.createElement('div');qb.className='quickbar';qb.innerHTML='<button id="fastAdd">＋ Fotos</button><button class="newDesign" id="fastNewDesign">✦ Otra opción</button><button id="fastExport">↑ Exportar</button>';if(top)top.after(qb);
const persistentExport=$('#fastExport');persistentExport.className='chipBtn persistentExport';document.querySelector('.navBtns')?.prepend(persistentExport);
const empty=document.createElement('div');empty.className='emptyQuick';empty.innerHTML='<div class="emptyIcon">▧</div><b>Empieza con tus fotos</b><small>Elige tus imágenes. Elige un template con tus fotos y crea tu carrusel.</small><button id="emptyAdd">＋ Elegir fotos</button>';if(qb)qb.after(empty);
const photoInput=$('#photosInput');
const undoAction=document.createElement('button');undoAction.className='fastToastAction';undoAction.textContent='Deshacer';document.body.appendChild(undoAction);
let busy=false;
function setBusy(on){busy=on;document.documentElement.dataset.projectBusy=String(on);qb.classList.toggle('busy',on);const eb=$('#emptyAdd');if(eb)eb.disabled=on}
function fire(primary,fallback){const a=$(primary);if(a){a.click();return true}const b=fallback?$(fallback):null;if(b){b.click();return true}return false}
function hideClutter(){const bar=$('#controlBar');if(bar)bar.classList.add('speedHidden');$('#randomBtn')?.classList.add('speedHidden');$('#slideBtn')?.classList.add('speedHidden')}
function emptyState(){const isEmpty=!S.photos?.length||!S.slides?.length;studio?.classList.toggle('emptyStateFast',isEmpty);persistentExport.style.display=!isEmpty&&studio?.classList.contains('on')?'block':'none';empty.classList.toggle('on',isEmpty);if(isEmpty){const count=studio?.querySelector('.studioTop small');if(count)count.textContent='Nuevo proyecto'}return isEmpty}
hideClutter();emptyState();
function remember(){prefs.slides=S.slides?.length||prefs.slides;try{localStorage.setItem(PREF,JSON.stringify(prefs))}catch(e){console.warn('Preferences unavailable',e)}}
let quickUndo=null,undoTimer=null;
function offerUndo(label){quickUndo=S.history.at(-1);undoAction.classList.add('on');clearTimeout(undoTimer);undoTimer=setTimeout(()=>undoAction.classList.remove('on'),3000);toast(label)}
undoAction.onclick=()=>{if(!quickUndo||busy)return;if(S.history.at(-1)===quickUndo){undo();toast('Deshecho')}quickUndo=null;undoAction.classList.remove('on')};
FrameLifecycle.on('afterRender',()=>{if(quickUndo&&S.history.at(-1)!==quickUndo){quickUndo=null;undoAction.classList.remove('on')}});
function startPhotoFlow(){if(!busy)window.framePhotoImport.selectPhotos()}
$('#fastNewDesign').onclick=()=>{if(busy)return;if(emptyState()){startPhotoFlow();return}setBusy(true);requestAnimationFrame(()=>{try{const changed=typeof window.FRAME_rebuildStory==='function'?window.FRAME_rebuildStory():fire('#directorBtn','#randomBtn');if(changed!==false){remember();offerUndo('Otra opción lista')}}finally{setTimeout(()=>setBusy(false),180)}})};
$('#fastExport').onclick=()=>{if(busy)return;if(emptyState()){startPhotoFlow();return}openSheet('#exportSheet')};
$('#fastAdd').onclick=startPhotoFlow;$('#emptyAdd').onclick=startPhotoFlow;
const exportTool=$('#exportBtn');if(exportTool)exportTool.onclick=()=>{if(!busy&&!exportBusy)openSheet('#exportSheet')};
FrameLifecycle.on('beforeRender',emptyState);FrameLifecycle.on('afterSave',remember);remember();
const storageNotice=document.createElement('p');storageNotice.id='storageNotice';storageNotice.hidden=true;storageNotice.setAttribute('role','status');storageNotice.style.cssText='margin:0 16px 12px;padding:12px;border:1px solid #8c7050;border-radius:12px;color:#efd5b2;font-size:12px;line-height:1.5';storageNotice.innerHTML='<span>Este proyecto no está guardado en el dispositivo.</span><div class="storageActions"><button id="retrySaveBtn">Reintentar guardar</button><button id="backupNoticeBtn">Guardar copia</button></div>';qb.after(storageNotice);
function syncStorageNotice(){storageNotice.hidden=S.storageReady!==false}
window.FRAME_projectTask=async task=>{if(busy||exportBusy||window.framePhotoImport?.active)return;setBusy(true);try{return await task()}finally{setBusy(false)}};
FrameLifecycle.on('afterRender',syncStorageNotice);FrameLifecycle.on('afterSave',syncStorageNotice);
window.FRAME_newProject=async()=>{
  if(busy||exportBusy||window.framePhotoImport?.active)return;
  if(!confirm('¿Crear un proyecto nuevo? Se eliminarán las fotos guardadas de este proyecto en este dispositivo.'))return;
  setBusy(true);let previous=null,removed=false;
  try{previous=localStorage.getItem(SAVE_KEY);localStorage.removeItem(SAVE_KEY);removed=true;await FramePhotoStore.clear();S.photos.forEach(p=>URL.revokeObjectURL(p.url));location.reload()}
  catch(error){if(removed&&previous)try{localStorage.setItem(SAVE_KEY,previous)}catch{}console.warn('Project reset failed',error);toast('No pude eliminar el proyecto guardado. Intenta de nuevo.')}
  finally{setBusy(false)}
};
let persistenceWarning=false;
function progress(message){const loading=$('#loading');loading.querySelector('b').textContent=message;loading.querySelector('span').textContent='';loading.classList.add('on')}
function showStudio(){
  $('#uploadScreen').classList.remove('on');studio.classList.add('on');$('#newBtn').style.display='block';
  renderAll();
}
window.framePhotoImport=new PhotoImportController({
  input:photoInput,
  isBlocked:()=>busy,
  setBusy:on=>{setBusy(on);photoInput.disabled=on;$('#resumeBtn').disabled=on;$('#newBtn').disabled=on},
  requestTemplate:files=>FrameJourney.selectFiles(files),
  showProgress:progress,
  hideProgress:()=>{$('#loading').classList.remove('on');emptyState()},
  yieldToPaint:()=>new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0))),
  analyzePhotos:FramePhotoAnalysis.analyzePhotos,
  checkpoint:()=>({state:clone(S),studio:studio.classList.contains('on')}),
  commitPhotos:(photos,answers)=>{S.photos=[...S.photos,...photos];S.frameBrief=answers;window.FRAME_setFormat?.(answers.format||S.frameFormat,false);S.frameTemplateFamily=answers.familyId;S.frameLocation=FramePhotoLocation.settings(answers,S.photos);persistenceWarning=false;S.storageReady=false},
  generateStoryboard:()=>buildSlides(),
  render:showStudio,
  persistPhotos:async(files,photos)=>{
    try{
      await FramePhotoStore.put(files,photos);
      S.storageReady=true;
      if(!saveProject({allowImport:true}))throw Error('Project metadata could not be saved');
      // Discard orphan originals only after committing a restorable model.
      try{await FramePhotoStore.prune(S.photos.map(photo=>photo.id))}catch(error){console.warn('Original cleanup will retry on the next save',error)}
    }catch(error){persistenceWarning=true;S.storageReady=false;console.warn('Project storage failed',error)}
  },
  rollback:checkpoint=>{S=checkpoint.state;studio.classList.toggle('on',checkpoint.studio);$('#uploadScreen').classList.toggle('on',!checkpoint.studio);renderAll()},
  releasePhotos:photos=>photos.forEach(photo=>URL.revokeObjectURL(photo.url)),
  onSuccess:count=>{syncStorageNotice();toast(persistenceWarning?'Fotos listas; no se pudo guardar en este dispositivo':`${count} fotos listas`)},
  onError:error=>{console.warn('Photo import failed',error);toast('No pude añadir esas fotos. Tu proyecto se conserva.')},
  onPhase:(phase,count)=>{
    document.documentElement.dataset.photoImportPhase=phase;
    document.dispatchEvent(new CustomEvent('frame:import-phase',{detail:{phase,count}}));
  }
});
$('#resumeBtn').onclick=async()=>{
  if(busy)return;
  setBusy(true);photoInput.disabled=true;
  const previous=S;
  try{
    progress('Restaurando tus fotos…');
    let saved;
    try{saved=JSON.parse(localStorage.getItem(SAVE_KEY)||'null')}catch(e){}
    if(!saved?.photos?.length||!Array.isArray(saved.slides))throw new Error('No saved project');
    await FramePhotoStore.restore(saved);
    await FramePhotoColors.ensure(saved.photos);
    saved.storageReady=true;S=saved;showStudio();toast('Proyecto restaurado');
  }catch(error){S=previous;console.warn('Project restore failed',error);toast('No pude restaurar los originales guardados')}
  finally{$('#loading').classList.remove('on');photoInput.disabled=false;setBusy(false)}
};
})();
;
(()=>{
const css=document.createElement('style');css.textContent=`
/* Rescue pass: selection is safe; editing is intentional */
.imgLayer,.textLayer{touch-action:manipulation!important}.imgLayer.isEditArmed,.textLayer.isEditArmed{touch-action:none!important;outline:2px solid rgba(255,255,255,.92)!important;outline-offset:3px}.editHint{position:fixed;left:50%;bottom:calc(164px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:95;display:none;gap:7px;padding:7px;border-radius:18px;background:rgba(17,17,20,.94);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(18px)}.editHint.on{display:flex}.editHint button{min-height:38px;padding:0 13px;border-radius:12px;border:0;background:#28282e;color:#fff;font-size:11px;font-weight:700}.editHint .danger{background:#3a171b;color:#ff9da6}.textQuickEdit{display:flex;gap:8px;margin:10px 0 2px}.textQuickEdit button{flex:1;min-height:42px;border-radius:13px;border:1px solid #303036;background:#111114;color:#eee;font-weight:700}.textQuickEdit .danger{border-color:#55252b;color:#ff8e98}.textLayer{cursor:pointer}
`;document.head.appendChild(css);
let armed=null;FrameLifecycle.on('afterRender',()=>{if(!S.selected)disarm()});document.addEventListener('frame:page-change',()=>{if(!S.selected)disarm()});
const bar=document.createElement('div');bar.className='editHint';bar.innerHTML='<button id="uxReplace" hidden>Reemplazar</button><button id="uxEdit">Editar</button><button id="uxMove">Mover</button><button class="danger" id="uxDelete">Eliminar</button>';document.body.appendChild(bar);
function layer(){if(!S.selected)return null;return S.slides[S.currentSlide]?.layers.find(l=>l.id===S.selected)||null}
function disarm(){if(armed){armed.classList.remove('isEditArmed');armed=null}bar.classList.remove('on');document.body.classList.remove('uxArmed')}
function selectOnly(el){disarm();const si=+el.dataset.slide,id=el.dataset.id,type=el.classList.contains('textLayer')?'text':'img';S.currentSlide=si;alignStage();S.selected=id;S.selectedType=type;$('#uxEdit').textContent=type==='img'?'Reencuadrar':'Editar';$('#uxMove').hidden=type==='img';$('#uxReplace').hidden=type!=='img';renderFilmstrip?.();renderSheets?.();bar.classList.add('on')}
function arm(){const el=document.querySelector(`.slide[data-slide="${S.currentSlide}"] [data-id="${S.selected}"]`)||document.querySelector(`[data-id="${S.selected}"]`);if(!el)return;disarm();armed=el;armed.classList.add('isEditArmed');bar.classList.add('on');document.body.classList.add('uxArmed');toast(S.selectedType==='text'?'Arrastra para mover el texto':'Arrastra para reencuadrar')}
function remove(){const sl=S.slides[S.currentSlide];if(!sl||!S.selected)return;pushHistory?.();const i=sl.layers.findIndex(l=>l.id===S.selected);if(i<0)return;sl.layers.splice(i,1);S.selected=null;S.selectedType=null;disarm();renderAll();saveProject();toast('Elemento eliminado')}
function openEditor(){if(S.selectedType==='text'){renderTextSheet();openSheet('#textSheet');setTimeout(()=>$('#textInput')?.focus(),100)}else{window.FRAME_openPhotoEditor?.()}}
bar.querySelector('#uxReplace').onclick=()=>window.FRAME_openReplacement?.();bar.querySelector('#uxEdit').onclick=openEditor;bar.querySelector('#uxMove').onclick=arm;bar.querySelector('#uxDelete').onclick=remove;
// Capture touch before legacy handlers: a normal touch only selects. Movement requires explicit Mover.
document.addEventListener('touchstart',e=>{const el=e.target.closest?.('.imgLayer,.textLayer');if(!el)return;if(el===armed)return;e.stopImmediatePropagation();selectOnly(el)},{capture:true,passive:true});
document.addEventListener('touchmove',e=>{const el=e.target.closest?.('.imgLayer,.textLayer');if(el&&el!==armed)e.stopImmediatePropagation()},{capture:true,passive:true});
document.addEventListener('touchend',e=>{const el=e.target.closest?.('.imgLayer,.textLayer');if(el&&el!==armed){e.stopImmediatePropagation();bar.classList.add('on')}},{capture:true,passive:true});
document.addEventListener('click',e=>{const el=e.target.closest?.('.imgLayer,.textLayer');if(!el||el===armed)return;e.preventDefault();e.stopImmediatePropagation();selectOnly(el)},{capture:true});
// Keyboard users can reach the same explicit editors without touch gestures.
document.addEventListener('keydown',e=>{const el=e.target.closest?.('.imgLayer,.textLayer[tabindex]');if(!el||!['Enter',' '].includes(e.key))return;e.preventDefault();e.stopImmediatePropagation();selectOnly(el);openEditor()},{capture:true});
// Repeated photo taps keep selection stable; crop is an explicit action.
document.addEventListener('dblclick',e=>{const el=e.target.closest?.('.imgLayer,.textLayer');if(!el)return;e.preventDefault();e.stopImmediatePropagation();selectOnly(el);if(!el.classList.contains('imgLayer'))openEditor()},{capture:true});
// Add an unmistakable delete action inside the text editor itself.
function injectDelete(){const sh=$('#textSheet');if(!sh||$('#uxTextActions'))return;const host=sh.querySelector('.sheetBody')||sh;const row=document.createElement('div');row.id='uxTextActions';row.className='textQuickEdit';row.innerHTML='<button id="uxDoneText">Listo</button><button class="danger" id="uxDeleteText">Eliminar texto</button>';host.appendChild(row);row.querySelector('#uxDoneText').onclick=()=>{closeSheets();disarm()};row.querySelector('#uxDeleteText').onclick=remove}
injectDelete();const mo=new MutationObserver(injectDelete);mo.observe(document.body,{childList:true,subtree:true});
// Tapping outside clears edit intent, not the layout.
document.addEventListener('click',e=>{if(!e.target.closest?.('.imgLayer,.textLayer,.editHint,.sheet,dialog'))disarm()});
})();
;
/* Collection identity uses native layers, shared by selection, editor and export. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FrameTemplateStyle=api})(typeof window!=='undefined'?window:this,()=>{
  function background(family,photos,colors){return /^#[\da-f]{6}$/i.test(family?.background||'')?family.background:colors.resolve('auto',photos)}
  function decorate(sl,family,uid,index){
    const W=340,H=sl.frameFormat==='1:1'?340:sl.frameFormat==='9:16'?340*16/9:425;
    const recipe=family.visualRecipe,ink=['#101017','#122d48','#161616','#191919'].includes(sl.bg)?'#e8e5d9':'#403c35';
    const accent=recipe==='neon'?'#dfff64':recipe==='grid'?'#557f9c':recipe==='blocks'?'#c96542':ink;
    const add=(x,y,w,h,color=accent,z=2,kind='frame')=>sl.layers.push({id:uid(),type:'deco',kind,x:x*W,y:y*H,w:w*W,h:h*H,rot:0,z,color,hidden:false,locked:true,frameGraphic:true});
    const images=sl.layers.filter(l=>l.type==='img');
    if(recipe==='none'||!recipe)return;
    if(['studio','instant','sage','lilac','travel','pop'].includes(recipe)){
      if(recipe==='studio'){add(.08,.055,.84,.0015,'#9b9186');add(.08,.892,.18,.004,'#7b6554');add(.77,.892,.15,.0015,'#9b9186')}
      if(recipe==='sage'){add(index%2?.56:.04,.04,.40,.26,'#d3d7c5',1,'circle');add(index%2?.05:.67,.69,.28,.20,'#d3d7c5',1,'circle');add(.08,.90,.84,.0015,'#7a806a')}
      if(recipe==='lilac'){add(.045,.045,.91,.052,'#e8e0d0');add(.08,.88,.84,.0015,'#918199');add(.08,.90,.13,.008,'#918199')}
      if(recipe==='travel'){add(0,0,.055,1,'#8b9e84');add(.91,.03,.06,.83,'#d7c8ad');add(.10,.90,.80,.002,'#8b9e84')}
      if(recipe==='pop'){add(.055,.05,.23,.17,'#e48bb0');add(.70,.72,.25,.17,'#e48bb0');add(.06,.90,.27,.008,'#644275')}
      for(const l of images){
        const x=l.x/W,y=l.y/H,w=l.w/W,h=l.h/H;
        const color=recipe==='pop'?'#fff8e5':recipe==='travel'?'#fcf8ef':'#fffdf8';
        const pad=recipe==='instant'?.019:recipe==='studio'?.009:.013;
        add(x-pad,y-pad,w+pad*2,h+pad*2+(recipe==='instant'?.055:0),color,l.z-.5);
        if(recipe==='instant'){add(x+w*.35,y-.026,w*.30,.019,'#d3bea0',l.z-.25);add(x+w*.27,y+h+.027,w*.46,.0015,'#b5a48d',l.z-.25)}
        if(recipe==='travel')add(x+w*.27,y-.024,w*.27,.022,'#c7b68f',l.z-.25);
        if(recipe==='pop'){add(x-pad,y-pad,w+pad*2,.003,'#644275',l.z-.25);add(x-pad,y-pad,.003,h+pad*2,'#644275',l.z-.25)}
      }
    }else if(['rule','margin','journal','rail','columns','hinge'].includes(recipe)){
      const x=recipe==='hinge'?.5:recipe==='margin'?.13:.035;
      add(x,.06,.002,.81,ink);if(recipe==='journal')add(.055,.87,.84,.002,ink);
      if(recipe==='margin')for(let i=0;i<3;i++)add(.05,.13+i*.035,.045,.003,ink);
      if(recipe==='rail')add(.025,.06,.023,.14,ink);
      if(recipe==='columns')add(.06,.9,.88,.002,ink);
    }else if(['sprockets','registration'].includes(recipe)){
      for(let i=0;i<12;i++)for(const x of [.018,.963])add(x,.04+i*.073,.019,.018,ink);
      if(recipe==='registration')for(const x of [.03,.96]){add(x,.015,.002,.025,ink);add(x-.008,.026,.018,.002,ink)}
    }else if(['blocks','mosaic','ribbon','horizon','diagonal','neon','screen'].includes(recipe)){
      if(recipe==='blocks'){add(index%2?.04:.61,.04,.35,.31,'#c96542');add(index%2?.67:.04,.68,.29,.2,'#e2be60')}
      if(recipe==='mosaic'){add(.03,.06,.022,.22,ink);add(.77,.88,.19,.012,ink)}
      if(recipe==='ribbon')add(index%2?.62:.08,.03,.22,.87,'#d8c3ac');
      if(recipe==='horizon')add(.03,.88,.94,.011,ink);
      if(recipe==='diagonal'){add(.03,.035,.23,.012,ink);add(.94,.71,.013,.17,ink)}
      if(recipe==='neon'){add(.025,.035,.018,.86);add(.025,.895,.65,.012)}
      if(recipe==='screen'){add(.055,.025,.89,.018,ink);add(.055,.875,.89,.018,ink)}
    }else if(recipe==='grid'){
      for(let i=1;i<10;i++)add(i*.1,0,.001,1,'#28506b');for(let i=1;i<13;i++)add(0,i*.075,1,.0008,'#28506b');
      for(const x of [.04,.94]){add(x,.88,.002,.035,'#91b4c7');add(x-.015,.897,.032,.002,'#91b4c7')}
    }else if(['stack','tape','mount','corners','postage','atelier'].includes(recipe)){
      for(const l of images){
        const x=l.x/W,y=l.y/H,w=l.w/W,h=l.h/H;
        if(recipe==='stack'){add(x+.012,y+.018,Math.min(w,.975-x-.012),Math.min(h,.89-y-.018),'#c1b5a3',l.z-.7);add(x-.01,y-.01,w+.02,h+.02,'#fffaf0',l.z-.5)}
        if(recipe==='tape'){add(x-.012,y-.008,w+.024,h+.016,'#fffdf7',l.z-.5);add(x+w*.32,y-.019,w*.3,.012,'#d5bd95',l.z-.25)}
        if(recipe==='mount'){add(x-.009,y-.009,w+.018,h+.018,'#b7a98c',l.z-.5)}
        if(recipe==='corners'||recipe==='atelier')for(const [a,b] of [[x-.012,y-.01],[x+w-.035,y+h-.009]]){add(a,b,.047,.003,ink,l.z-.25);add(a,b-.027,.004,.03,ink,l.z-.25)}
        if(recipe==='postage'){
          add(x-.014,y-.011,w+.028,h+.022,'#fffdf7',l.z-.5);
          for(let i=0;i<Math.floor(w*W/10);i++)for(const b of [y-.011,y+h+.002])add(x+i*10/W,b,.011,.009,sl.bg,l.z-.25,'circle');
          for(let i=0;i<Math.floor(h*H/10);i++)for(const a of [x-.014,x+w+.003])add(a,y+i*10/H,.011,.009,sl.bg,l.z-.25,'circle');
        }
      }
    }
  }
  return {background,decorate};
});

;
/* Curated, format-specific photo envelopes. Coordinates share preview/export units. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FrameTemplateLayouts=api})(typeof window==='undefined'?globalThis:window,()=>{
  const featured=['gallery_book','editorial_pair','full_bleed','museum_notes','offset_studies','linen_album','cinema_club','torn_atelier'];
  const editorial=['editorial_studio','instant_paper','sage_shapes','lilac_pages','travel_papers','pop_cards'];
  const slot=(x,y,w,h)=>({x,y,w,h,rotation:0});
  function editorialFamily(source,format){
    const tall=format==='9:16',square=format==='1:1',id=source.id;
    const v=(name,slots)=>({id:id+'_'+name+'_'+format.replace(':','x'),pageSpan:1,photoCount:slots.length,slots,captionRegion:{x:.09,y:.925,w:.82,h:.055}});
    // Paper and graphic accents stay outside these envelopes. Unknown subjects retain the whole source.
    let covers,variants;
    if(id==='editorial_studio'){
      covers=[slot(.10,.13,.80,.66),slot(.08,.10,.72,.72),slot(.20,.14,.70,.65)];
      variants=[v('feature',[slot(.08,.08,.84,.75)]),v('columns',tall?[slot(.10,.07,.80,.38),slot(.10,.51,.80,.35)]:[slot(.08,.12,.39,.69),slot(.53,.20,.39,.61)]),v('essay',[slot(.09,.08,.82,.47),slot(.09,.63,.39,.24),slot(.53,.63,.38,.24)])];
    }else if(id==='instant_paper'){
      covers=[slot(.16,.12,.68,.62),slot(.11,.10,.74,.68),slot(.22,.16,.63,.61)];
      variants=[v('album',[slot(.12,.08,.76,.68)]),v('pair',tall?[slot(.16,.06,.68,.34),slot(.16,.52,.68,.34)]:[slot(.08,.12,.38,.62),slot(.55,.20,.37,.58)]),v('three',[slot(.10,.07,.48,.40),slot(.64,.10,.25,.29),slot(.34,.60,.54,.25)])];
    }else if(id==='sage_shapes'){
      covers=[slot(.13,.17,.70,.62),slot(.10,.11,.76,.69),slot(.21,.13,.69,.63)];
      variants=[v('botanical',[slot(.12,.12,.76,.69)]),v('balance',tall?[slot(.14,.08,.72,.35),slot(.14,.52,.72,.34)]:[slot(.08,.14,.40,.62),slot(.55,.25,.36,.54)]),v('study',[slot(.08,.10,.84,.45),slot(.17,.62,.32,.24),slot(.56,.62,.32,.24)])];
    }else if(id==='lilac_pages'){
      covers=[slot(.12,.21,.76,.57),slot(.16,.15,.68,.65),slot(.09,.19,.81,.62)];
      variants=[v('portrait',[slot(.16,.13,.68,.69)]),v('spread',tall?[slot(.12,.10,.76,.34),slot(.12,.53,.76,.31)]:[slot(.09,.20,.36,.59),slot(.53,.13,.38,.65)]),v('sequence',[slot(.09,.11,.82,.42),slot(.09,.61,.37,.25),slot(.54,.61,.37,.25)])];
    }else if(id==='travel_papers'){
      covers=[slot(.07,.09,.84,.70),slot(.13,.13,.79,.67),slot(.09,.07,.80,.77)];
      variants=[v('journey',[slot(.08,.07,.84,.77)]),v('postcards',tall?[slot(.09,.07,.82,.35),slot(.16,.53,.75,.34)]:[slot(.06,.09,.44,.68),slot(.56,.22,.37,.60)]),v('diary',[slot(.07,.08,.86,.45),slot(.09,.61,.34,.27),slot(.49,.60,.43,.27)])];
    }else{
      covers=[slot(.14,.14,.72,.66),slot(.11,.09,.73,.75),slot(.23,.17,.65,.65)];
      variants=[v('poster',[slot(.14,.10,.72,.75)]),v('duo',tall?[slot(.14,.07,.72,.36),slot(.14,.53,.72,.33)]:[slot(.09,.12,.36,.66),slot(.55,.20,.36,.62)]),v('tiles',[slot(.10,.09,.80,square?.43:.45),slot(.10,.62,.34,.23),slot(.56,.62,.34,.23)])];
    }
    return {...source,curated:true,variants,covers:covers.map((s,i)=>v('cover_'+i,[s]))};
  }
  function family(source,format){
    if(editorial.includes(source.id))return editorialFamily(source,format);
    if(!featured.includes(source.id))return source;
    const tall=format==='9:16',square=format==='1:1',id=source.id;
    const margin=id==='full_bleed'?0:id==='linen_album'?.075:id==='torn_atelier'?.055:.06;
    const gap=id==='full_bleed'?.008:.022;
    const bottom=id==='full_bleed'?1:.88,top=id==='full_bleed'?0:.055;
    const width=1-2*margin,height=bottom-top;
    const grid=(cols,rows)=>Array.from({length:cols*rows},(_,i)=>slot(margin+(i%cols)*(width+gap)/cols,top+Math.floor(i/cols)*(height+gap)/rows,(width-gap*(cols-1))/cols,(height-gap*(rows-1))/rows));
    const variant=(name,slots)=>({id:id==='museum_notes'&&name.startsWith('grid')?'museum_'+name.slice(4):id+'_'+name+'_'+format.replace(':','x'),pageSpan:1,photoCount:slots.length,slots,captionRegion:{x:margin||.04,y:.925,w:width||.92,h:.055}});
    const wide=slot(margin,top,width,height);
    let interiors;
    if(id==='museum_notes')interiors=[variant('grid4',grid(2,2)),variant('grid6',grid(tall?2:3,tall?3:2)),variant('grid9',grid(3,3))];
    else if(id==='editorial_pair')interiors=[variant('diptych',grid(tall?1:2,tall?2:1)),variant('triptych',grid(tall?1:3,tall?3:1)),variant('paired',grid(tall?2:1,tall?1:2))];
    else if(id==='full_bleed')interiors=[variant('single',[wide]),variant('pair',grid(tall?1:2,tall?2:1)),variant('four',grid(2,2))];
    else if(id==='offset_studies')interiors=[variant('step',[slot(.06,.055,.66,tall?.49:.53),slot(.35,tall?.57:.49,.59,tall?.31:.39)]),variant('details',[slot(.06,.055,.88,.51),slot(.06,.60,.43,.28),slot(.51,.60,.43,.28)])];
    else if(id==='cinema_club')interiors=[variant('still',[slot(.025,.19,.95,square?.56:.60)]),variant('double',[slot(.025,.07,.95,.36),slot(.025,.51,.95,.36)]),variant('reel',grid(1,3))];
    else if(id==='torn_atelier')interiors=[variant('portrait',[wide]),variant('diptych',grid(tall?1:2,tall?2:1)),variant('asymmetric',[slot(.055,.06,.89,.48),slot(.27,.59,.675,.29)])];
    else if(id==='linen_album')interiors=[variant('single',[wide]),variant('pair',grid(tall?1:2,tall?2:1)),variant('four',grid(2,2))];
    else interiors=[variant('center',[wide]),variant('left',[slot(.055,.055,.84,.825)]),variant('right',[slot(.105,.075,.84,.805)]),
      variant('spread',grid(2,1)),variant('strips',grid(1,2)),
      variant('triptych',grid(1,3)),
      variant('feature_details',[slot(.06,.055,.88,.48),slot(.06,.557,.429,.323),slot(.511,.557,.429,.323)]),
      variant('side_story',[slot(.06,.055,.53,.825),slot(.612,.055,.328,.4015),slot(.612,.4785,.328,.4015)]),
      variant('contact_four',grid(2,2))];
    // End pages stay substantial; airy is intentional rather than a tiny thumbnail.
    if(id!=='museum_notes')interiors.push(variant('pause',[slot(id==='offset_studies'?.17:margin,.17,width*.88,.64)]),variant('coda',[slot(margin,.11,width,.77)]));
    const covers=[variant('cover_open',[wide]),variant('cover_offset',[slot(margin+(id==='gallery_book'?.035:0),.085,width*.94,.79)]),variant('cover_close',[slot(margin,.055,width,.80)])];
    return {...source,curated:true,variants:interiors,covers};
  }
  return {featured,editorial,family};
});

;
/* In-place design adjustments preserve photo crops and use native export layers. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FrameDesign=api})(typeof window==='undefined'?globalThis:window,()=>{
  const spacing={compact:1.045,balanced:1,airy:.88};
  function apply(sl,setting={}){
    if(sl.storySpan)return false;
    const W=340,H=sl.frameFormat==='1:1'?340:sl.frameFormat==='9:16'?340*16/9:425;
    const layers=sl.layers.filter(l=>l.type==='img'||l.type==='deco'),images=layers.filter(l=>l.type==='img');if(!images.length)return false;
    const previous=sl.frameDesignScale||1,target=spacing[setting.spacing]||1;
    const cx=W/2,cy=H*.46;
    let k=target/previous;
    if(k>1){
      for(const l of images){const a=(l.rot||0)*Math.PI/180,bw=Math.abs(l.w*Math.cos(a))+Math.abs(l.h*Math.sin(a)),bh=Math.abs(l.h*Math.cos(a))+Math.abs(l.w*Math.sin(a));
        const left=l.x+l.w/2-bw/2,right=left+bw,top=l.y+l.h/2-bh/2,bottom=top+bh;
        if(left<cx)k=Math.min(k,cx/(cx-left));if(right>cx)k=Math.min(k,(W-cx)/(right-cx));if(top<cy)k=Math.min(k,cy/(cy-top));if(bottom>cy)k=Math.min(k,(H-cy)/(bottom-cy));
      }
    }
    layers.forEach(l=>{l.x=cx+(l.x-cx)*k;l.y=cy+(l.y-cy)*k;l.w*=k;l.h*=k});sl.frameDesignScale=previous*k;
    for(const l of images){if(!Object.hasOwn(l,'frameOriginalBorder'))l.frameOriginalBorder=l.frameBorder||0;
      l.frameBorder=setting.border==='none'?0:setting.border==='fine'?.65:setting.border==='bold'?2:l.frameOriginalBorder;
      if(setting.border==='fine'||setting.border==='bold')l.frameBorderColor=['#101012','#161616'].includes(sl.bg)?'#f1eee7':'#242322';
    }
    return true;
  }
  return {apply,spacing};
});

;
/* Pure composition engine. Files, decoding, persistence and UI belong to their owners. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FrameTemplateEngine = api;
})(typeof window !== 'undefined' ? window : this, function() {
  const W = 340, H = 425;
  const formats=typeof module==='object'&&module.exports?require('./formats.js'):window.FrameFormats;
  const colors=typeof module==='object'&&module.exports?require('./photo-colors.js'):window.FramePhotoColors;
  const style=typeof module==='object'&&module.exports?require('./template-style.js'):window.FrameTemplateStyle;
  const layouts=typeof module==='object'&&module.exports?require('./template-layouts.js'):window.FrameTemplateLayouts;
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const aspect = p => Number(p.aspect || p.width / p.height || p.w / p.h) || 1;
  const faces = p => p.faces?.length ? p.faces : p.faceUnion ? [p.faceUnion] : [];
  function seeded(seed) {
    let s = seed >>> 0;
    return () => { s += 0x6D2B79F5; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function weighted(rows, random) {
    let n = random() * rows.reduce((sum, r) => sum + r.weight, 0);
    return rows.find(r => (n -= r.weight) < 0) || rows.at(-1);
  }
  function union(p) {
    const f = faces(p);
    if (!f.length) return null;
    const x = Math.min(...f.map(b => b.x)), y = Math.min(...f.map(b => b.y));
    return {x, y, w: Math.max(...f.map(b => b.x + b.w)) - x, h: Math.max(...f.map(b => b.y + b.h)) - y};
  }
  // CSS object-position and canvas export use the same excess-pixel percentage.
  function crop(p, w, h) {
    const ratio = aspect(p), target = w / h;
    const vw = Math.min(1, target / ratio), vh = Math.min(1, ratio / target);
    const u = union(p);
    const x = clamp((u ? u.x + u.w / 2 : .5) - vw / 2, 0, 1 - vw);
    const y = clamp((u ? u.y + u.h / 2 : .5) - vh / 2, 0, 1 - vh);
    const safe = !u || (u.x >= x - .001 && u.y >= y - .001 && u.x + u.w <= x + vw + .001 && u.y + u.h <= y + vh + .001);
    return {offX: vw < .999 ? (x / (1 - vw) - .5) * 100 : 0,
      offY: vh < .999 ? (y / (1 - vh) - .5) * 100 : 0, safe, visible: {x, y, w: vw, h: vh}, retained: vw * vh};
  }
  function fittedSlot(slot, p, W=340, H=425) {
    const result = {...slot};
    const target = slot.w * W / (slot.h * H), ratio = aspect(p);
    if (ratio > target) { result.h = slot.w * W / ratio / H; result.y += (slot.h - result.h) / 2; }
    else { result.w = slot.h * H * ratio / W; result.x += (slot.w - result.w) / 2; }
    return result;
  }
  function assign(variant, pool, random, allowOverlap = false, W=340, H=425) {
    if (variant.photoCount > pool.length) return null;
    const free = [...pool], assigned = new Array(variant.slots.length), editorial=variant.id.startsWith('gallery_book_');
    // Constrained small cells get first choice; groups remain available for large slots.
    const order = variant.slots.map((s, i) => ({s, i})).sort((a,b) => a.s.w*a.s.h - b.s.w*b.s.h);
    let fit = 0;
    for (const {s, i} of order) {
      const ranked = free.map(p => {
        let slot = s, c = crop(p, s.w * W, s.h * H);
        if (p.faceAnalysisStatus==='unavailable' || (editorial && (!c.safe || c.retained<(variant.photoCount===1?.76:.64))) || (variant.photoCount === 1 && !(editorial&&c.safe&&c.retained>=.76) && !((variant.id.startsWith('bleed_')||variant.id.startsWith('full_bleed_')) && c.safe && c.retained >= .68))) { slot = fittedSlot(s, p, W, H); c = crop(p, slot.w * W, slot.h * H); }
        const count = p.faceCount || faces(p).length, area = slot.w * slot.h;
        const dense = variant.photoCount > 1;
        const safe = c.safe && !(dense && count >= 3 && area < .28) && !(dense && count >= 2 && area < .14) && !(allowOverlap && (count || p.faceAnalysisStatus==='unavailable'));
        // Image variance may be in thousands. It must never override crop safety.
        const quality = Math.log1p(Math.max(0, Number(p.score) || 0)) / 4;
        const reference=assigned.find(Boolean)?.p;
        const rgb=q=>Array.isArray(q?.avg)&&q.avg.length>=3?q.avg:null;
        const a=rgb(p),b=rgb(reference);
        const harmony=editorial&&a&&b?1-Math.min(1,Math.hypot(...a.map((v,i)=>v-b[i]))/300):0;
        return {p, slot, c, safe, score: c.retained * 16 + Math.min(quality, 4) + harmony*3 + random() * 9};
      }).filter(r => r.safe).sort((a,b) => b.score-a.score);
      if (!ranked.length) return null;
      const best = ranked[0]; assigned[i] = best; fit += best.c.retained;
      free.splice(free.indexOf(best.p), 1);
    }
    return {assigned, fit: fit / assigned.length};
  }
  function canSpread(p, span, W=340, H=425) {
    if (p.faceAnalysisStatus==='unavailable') return false;
    if (aspect(p) < span * (W/H) * .8) return false;
    const c = crop(p, W * span, H);
    if (!c.safe) return false;
    // A face can fit the composite while still being severed at a page boundary.
    return faces(p).every(f => {
      const left = (f.x - c.visible.x) / c.visible.w, right = (f.x + f.w - c.visible.x) / c.visible.w;
      for (let i = 1; i < span; i++) if (left - .015 < i/span && right + .015 > i/span) return false;
      return true;
    });
  }
  function heroScore(p,W=340,H=425){
    const brightness=Number(p.brightness??128),exposure=1-Math.min(1,Math.abs(brightness-128)/128);
    const sharp=Math.log1p(Math.max(0,Number(p.sharpness??p.variance??0)));
    const resolution=Math.min(1,Math.min(p.width||p.w||1000,p.height||p.h||1000)/1400);
    const fit=crop(p,W*.84,H*.8);
    return (fit.safe?12:-30)+fit.retained*10+exposure*8+Math.min(sharp,10)*1.5+resolution*4+(faces(p).length===1?3:0);
  }
  function captionInk(bg){
    let c=bg.startsWith('#')?bg.slice(1).match(/../g).map(v=>parseInt(v,16)):(bg.match(/\d+/g)||[255,255,255]).map(Number);
    return c[0]*.2126+c[1]*.7152+c[2]*.0722<135?'#f7f7f5':'#222222';
  }
  function signature(slides) {
    return slides.map(sl => `${sl.frameLayout}:${sl.layers.filter(l=>l.type==='img').map(l=>l.photo.id).join(',')}`).join('|');
  }
  // Compare the result after contain-fitting, without names, layer IDs or photo order.
  function geometry(sl) {
    const [W,H]=formats.dimensions(sl.frameFormat);
    return sl.layers.filter(l=>l.type==='img'&&!l.hidden).map(l=>[l.x/W,l.y/H,l.w/W,l.h/H,l.rot||0]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  }
  function distance(a,b){
    if(!a||!b||a.length!==b.length)return 1;
    return a.reduce((sum,row,i)=>sum+row.slice(0,4).reduce((n,v,j)=>n+Math.abs(v-b[i][j]),0)/4+Math.abs(row[4]-b[i][4])/180,0)/a.length;
  }
  function visualSignature(slides){
    return JSON.stringify(slides.map(sl=>[sl.bg,sl.layers.filter(l=>!l.hidden).map(l=>[l.type,l.kind||'',l.frameCut?.kind||'',l.frameBorder||0,l.color||'',l.x,l.y,l.w||0,l.h||0,l.rot||0].map(v=>typeof v==='number'?Math.round(v/3)*3:v)).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))]));
  }
  function captionLines(text) {
    const words=String(text).trim().slice(0,120).split(/\s+/).flatMap(word=>word.match(/.{1,40}/g)||[]), lines=[''];
    words.forEach(word=>{const last=lines.length-1;if((lines[last]+' '+word).trim().length>40 && lines[last])lines.push(word);else lines[last]=(lines[last]+' '+word).trim()});
    return lines.join('\n');
  }
  function generate({catalog, photos, brief = {}, familyId, previous, seed = Date.now(), caption = '', heroPhotoId, backgroundMode = 'collection', frameTreatment = 'gallery', backgroundColor, format = '4:5'}) {
    const [W,H]=formats.dimensions(format);
    if (!photos.length) return {slides: [], familyId: null, signature: ''};
    const random = seeded(seed), families = catalog.families.map(f=>layouts.family(f,format));
    const weights = families.map(f => {
      let weight = f.initialWeight;
      if (f.preferPurpose.includes(brief.purpose)) weight *= 1.8;
      if (f.preferVibe.includes(brief.vibe)) weight *= 2;
      if (brief.vibe === 'clean' && ['film_archive','soft_scrapbook','color_editorial'].includes(f.id)) weight *= .08;
      if (brief.vibe === 'color' && f.id === 'color_editorial') weight *= 8;
      if (brief.vibe === 'bold' && f.id === 'soft_scrapbook') weight *= 5;
      if (brief.purpose === 'showcase' && f.id === 'museum_notes') weight *= 2.5;
      // Recency is handled as eligibility, so high weights cannot immediately repeat.
      if (f.id==='continuous' && !photos.some(p=>canSpread(p,2,W,H))) weight=0;
      return {f, weight};
    });
    const recent = [...new Set([...(previous?.recentFamilies||[]),previous?.dir].filter(Boolean))].slice(-3);
    const fresh = weights.filter(row=>row.weight>0 && !recent.includes(row.f.id));
    const family = families.find(f=>f.id===familyId) || weighted(fresh.length?fresh:weights.filter(row=>row.weight>0), random).f;
    const gallery = families.find(f=>f.id==='gallery_book').variants.filter(v=>v.photoCount===1);
    const pairs = families.find(f=>f.id==='editorial_pair').variants;
    const bg = backgroundMode==='collection'?style.background(family,photos,colors):colors.resolve(backgroundMode,photos,backgroundColor);
    const candidates = [], editorial=family.id==='gallery_book';
    const recentStructures=(previous?.dir===family.id?previous.recentStructures:[])||[], recentOpeners=(previous?.dir===family.id?previous.recentOpeners:[])||[];
    const profiles=[[1,2,3,1],[2,1,3,2],[3,2,2,1],[4,2,1,1],[2,3,1,2],[1,4,2,1],[3,1,4,2],[2,2,3,1]];
    for (let attempt = 0; attempt < 12; attempt++) {
      let serial = 0, pool = [...photos], slides = [], totalFit = 0, fitCount = 0;
      const profile=profiles[(attempt+(seed>>>0)%profiles.length)%profiles.length];
      const uid = () => `tpl_${seed}_${attempt}_${++serial}`;
      const layer = (p, slot, c, index = 0) => ({id:uid(),type:'img',photo:p,x:slot.x*W,y:slot.y*H,w:slot.w*W,h:slot.h*H,
        rot:slot.rotation||0,zoom:1,offX:c.offX,offY:c.offY,z:10+index,hidden:false,locked:false,moveMode:'crop',storyAuto:true});
      const page = kind => ({id:uid(),bg,frameFormat:formats.get(format).id,layers:[],palette:null,favorite:false,frameAuto:true,frameFamily:family.id,frameLayout:kind});
      const seen=[];
      function distinguish(sl){
        const original=geometry(sl),memory=[...seen,...(editorial?[]:(previous?.recentGeometry||[]))];
        if(!memory.some(g=>distance(original,g)<.045)){seen.push(original);return}
        const imgs=sl.layers.filter(l=>l.type==='img'),bounds=imgs.map(l=>{const a=l.rot*Math.PI/180,w=Math.abs(l.w*Math.cos(a))+Math.abs(l.h*Math.sin(a)),h=Math.abs(l.w*Math.sin(a))+Math.abs(l.h*Math.cos(a));return {x:l.x+l.w/2-w/2,y:l.y+l.h/2-h/2,w,h}});
        const x=Math.min(...bounds.map(b=>b.x)),y=Math.min(...bounds.map(b=>b.y)),w=Math.max(...bounds.map(b=>b.x+b.w))-x,h=Math.max(...bounds.map(b=>b.y+b.h))-y;
        const old=imgs.map(l=>({...l}));let best,merit=-1;
        // A uniform transform preserves every source crop, face and inter-image gap.
        for(let i=0;i<(family.curated?96:24);i++){
          const ceiling=Math.min(.96,(W-34)/w,(H*.87-42)/h),floor=Math.min(sl.frameHero ? .83 : .68,ceiling*.8);
          const k=family.curated?Math.min(1,(W-24)/w,(H*.88-24)/h)*(.86+(i%16)*.01):floor+random()*(ceiling-floor);
          const tx=family.curated?12+(i%3)/2*Math.max(0,W-24-w*k):17+random()*Math.max(0,W-34-w*k),ty=family.curated?12+(Math.floor(i/3)%5)/4*Math.max(0,H*.88-24-h*k):21+random()*Math.max(0,H*.87-42-h*k);
          imgs.forEach((l,j)=>{l.x=tx+(old[j].x-x)*k;l.y=ty+(old[j].y-y)*k;l.w=old[j].w*k;l.h=old[j].h*k});
          const g=geometry(sl),d=Math.min(...memory.map(other=>distance(g,other)));
          if(d>merit){merit=d;best=imgs.map(l=>({x:l.x,y:l.y,w:l.w,h:l.h}))}
        }
        imgs.forEach((l,j)=>Object.assign(l,best[j]));sl.frameVariation=true;seen.push(geometry(sl));
      }
      function append(v, assigned, front = false) {
        const sl = page(v.id);
        assigned.assigned.forEach((a, i) => sl.layers.push(layer(a.p,a.slot,a.c,i)));
        distinguish(sl);
        if (v.captionRegion) sl.frameCaptionRegion = {...v.captionRegion};
        if (front) slides.splice(slides[0]?.frameHero ? 1 : 0,0,sl); else slides.push(sl);
        const used = new Set(assigned.assigned.map(a=>a.p.id));
        pool = pool.filter(p=>!used.has(p.id)); totalFit += assigned.fit; fitCount++;
      }
      const wantedHero=pool.find(p=>p.id===heroPhotoId);
      if(wantedHero || (!family.collageFirst && (!editorial||profile[0]===1) && pool.length>=4 && (family.curated||['story','impact'].includes(brief.purpose)))){
        const rankedHeroes=[...pool].sort((a,b)=>heroScore(b,W,H)-heroScore(a,W,H));
        const hero=wantedHero||(editorial?rankedHeroes.slice(0,Math.min(4,rankedHeroes.length)).sort((a,b)=>(heroScore(b,W,H)-(recentOpeners.includes(b.id)?10:0))-(heroScore(a,W,H)-(recentOpeners.includes(a.id)?10:0)))[attempt%Math.min(3,rankedHeroes.length)]:rankedHeroes[0]);
        const covers=family.covers||[{id:'editorial_hero',slots:[{x:.08,y:.06,w:.84,h:.80}],captionRegion:{x:.08,y:.9,w:.84,h:.06}}];
        const freshCovers=covers.filter(v=>v.id!==previous?.layouts?.[0]);
        const cover=(freshCovers.length?freshCovers:covers)[attempt % (freshCovers.length||covers.length)];
        const box=cover.slots[0];
        const fit=crop(hero,box.w*W,box.h*H);
        const slot=hero.faceAnalysisStatus!=='unavailable' && fit.safe && fit.retained>.82 ? box : fittedSlot(box,hero,W,H);
        const c=crop(hero,slot.w*W,slot.h*H),sl=page(cover.id);
        sl.layers.push(layer(hero,slot,c));sl.frameHero=true;
        distinguish(sl);
        if(cover.captionRegion)sl.frameCaptionRegion={...cover.captionRegion};
        slides.push(sl);pool=pool.filter(p=>p.id!==hero.id);totalFit+=c.retained;fitCount++;
      }
      // Dense, orderly grids are intentional layouts, never nine "too small" penalties.
      if (['museum_notes','contact_press'].includes(family.id)) {
        const grids = [...family.variants].sort((a,b)=>b.photoCount-a.photoCount);
        const max = family.id==='contact_press' ? (brief.density==='airy'?4:brief.density==='rich'?12:8) : brief.density === 'airy' && brief.purpose !== 'showcase' ? 6 : 9;
        const eligible = grids.filter(v=>v.photoCount<=max && v.photoCount<=pool.length);
        for (const v of eligible) {
          const assigned = assign(v,pool,random,false,W,H);
          if (assigned) { append(v,assigned); break; }
        }
      }
      if (family.id === 'continuous'||family.crossPage) {
        const variants = family.variants.filter(v=>v.pageSpan>1).map(v=>({v,key:random()})).sort((a,b)=>a.key-b.key).map(row=>row.v);
        for (const v of variants) {
          const p = [...pool].sort(()=>random()-.5).find(p=>canSpread(p,v.pageSpan,W,H));
          if (!p) continue;
          const c = crop(p,W*v.pageSpan,H);
          for (let i=0;i<v.pageSpan;i++) {
            const sl=page(v.id);
            sl.storySpan={photoId:p.id,start:0,span:v.pageSpan,seg:i};
            sl.layers.push({...layer(p,{x:-i,y:0,w:v.pageSpan,h:1},c),storySpan:true,storySeg:i,storySpanCount:v.pageSpan});
            slides.push(sl);
          }
          pool=pool.filter(q=>q.id!==p.id); break;
        }
      }
      while (pool.length) {
        let options = family.variants.filter(v=>v.pageSpan===1);
        if (family.id==='museum_notes' && slides.length) options=[...pairs,...gallery];
        else {
          // Keep each collection's silhouette; a family cover is the safe single fallback.
          options=[...options,...(family.covers||gallery)];
        }
        options=[...new Map(options.map(v=>[v.id,v])).values()];
        const ranked=[];
        for (const v of options) {
          if (v.photoCount>pool.length) continue;
          const a=assign(v,pool,random,family.allowOverlap && v.id.startsWith('scrapbook'),W,H);
          if (!a) continue;
          const native=family.variants.some(x=>x.id===v.id);
          const target=editorial?Math.min(pool.length,profile[slides.length%profile.length]):brief.density==='airy'?1.5:brief.density==='rich'?4:2.5;
          let score=a.fit*8+(family.curated?a.assigned.reduce((n,r)=>n+r.slot.w*r.slot.h,0)*(editorial?22:10):0)+(native?9:0)-Math.abs(v.photoCount-target)*(editorial?13:2)+random()*(editorial?5:8);
          if(editorial&&v.photoCount===1&&pool.length>1&&target>1)score-=9;
          const shape=a.assigned.map(row=>[row.slot.x,row.slot.y,row.slot.w,row.slot.h,row.slot.rotation||0]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
          if([...seen,...(previous?.recentGeometry||[])].some(g=>distance(shape,g)<.045))score-=24;
          if (v.id===slides.at(-1)?.frameLayout) score-=5;
          if (family.id==='museum_notes' && slides.length && pool.length>=2 && pool.length<=3 && v.photoCount===2) score+=20;
          if (brief.purpose==='impact' && !slides.length && v.photoCount===1) score+=12;
          if(family.collageFirst && !slides.length && v.id===family.variants[0].id)score+=22;
          if(family.collageFirst && slides.length && v.photoCount===1 && pool.length>1)score-=8;
          ranked.push({v,a,score});
        }
        ranked.sort((a,b)=>b.score-a.score);
        // A fitted single image is always eligible, even for a very wide group photo.
        const choice=ranked[0];
        if (!choice) throw new Error('No safe layout available');
        append(choice.v,choice.a,family.id==='museum_notes' && slides.length>0 && pool.length<=3);
      }
      // Only one user-authored caption per album. No fabricated dates or locations.
      const note = String(caption).trim().slice(0,120);
      const captionSlide = slides.find(sl=>sl.frameCaptionRegion);
      if (note && captionSlide) {
        const r=captionSlide.frameCaptionRegion;
        // Four short lines fit the reserved footer in both preview and export.
        captionSlide.layers.push({id:uid(),type:'text',text:captionLines(note),x:r.x*W,y:r.y*H,w:r.w*W,size:6.5,color:'#222222',font:'mono',weight:400,rot:0,z:40,hidden:false,locked:false,userTouched:true,frameCaption:true});
      }
      for(const sl of slides){
        if(sl.storySpan){
          if(family.cutStyle){const l=sl.layers[0],cut={kind:family.cutStyle,seed:(seed+7919)>>>0},u=union(l.photo),c=crop(l.photo,l.w,l.h),safe=l.photo.faceAnalysisStatus!=='unavailable'&&(!u||(u.y>=c.visible.y+.04*c.visible.h&&u.y+u.h<=c.visible.y+.96*c.visible.h));
            sl.layers.push({id:uid(),type:'deco',kind:'frame',x:l.x,y:l.y,w:l.w,h:l.h,rot:0,z:l.z-.25,color:'#f2eee5',frameCut:cut,cutPaper:true,hidden:false,locked:true});
            l.x+=l.w*.014;l.y+=l.h*.014;l.w*=.972;l.h*=.972;if(safe)l.frameCut=cut;
          }continue;
        }
        style.decorate(sl,family,uid,slides.indexOf(sl));
        if(frameTreatment==='mat'){
          sl.layers.forEach(l=>{l.x=W*.045+l.x*.91;l.y=H*.045+l.y*.91;if(l.type==='img'||l.type==='deco'){l.w*=.91;l.h*=.91}else if(l.type==='text'){l.w*=.91;l.size*=.91}});
          if(sl.frameCaptionRegion){const r=sl.frameCaptionRegion;sl.frameCaptionRegion={x:.045+r.x*.91,y:.045+r.y*.91,w:r.w*.91,h:r.h*.91}}
        }
        if(['print','darkroom'].includes(frameTreatment)){
          const paper=frameTreatment==='print'?'#ffffff':'#080809';
          const images=sl.layers.filter(l=>l.type==='img');
          for(const l of images){
            const backing={id:uid(),type:'deco',kind:'frame',x:l.x,y:l.y,w:l.w,h:l.h,rot:l.rot,z:l.z-.5,color:paper,framePaper:true,hidden:false,locked:true};
            const k=.86;l.x+=l.w*(1-k)/2;l.y+=l.h*.045;l.w*=k;l.h*=k;
            sl.layers.push(backing);
          }
        }
        if(frameTreatment==='fine')sl.layers.filter(l=>l.type==='img').forEach(l=>{l.frameBorder=.55;l.frameBorderColor=bg==='#101012'||bg==='#161616'?'#eeeeee':'#202020'});
        if(family.cutStyle){
          for(const l of sl.layers.filter(l=>l.type==='img')){
            const cut={kind:family.cutStyle,seed:(seed+serial++*7919)>>>0};
            // The backing owns the torn silhouette; leave a narrow visible paper lip.
            sl.layers.push({id:uid(),type:'deco',kind:'frame',x:l.x,y:l.y,w:l.w,h:l.h,rot:l.rot,z:l.z-.25,color:'#f2eee5',frameCut:cut,cutPaper:true,hidden:false,locked:true});
            const k=.972;l.x+=l.w*(1-k)/2;l.y+=l.h*(1-k)/2;l.w*=k;l.h*=k;
            const u=union(l.photo),c=crop(l.photo,l.w,l.h),margin=['diagonal','notch'].includes(cut.kind)?.18:.03;
            const safe=l.photo.faceAnalysisStatus!=='unavailable'&&(!u||(u.x>=c.visible.x+margin*c.visible.w&&u.y>=c.visible.y+margin*c.visible.h&&u.x+u.w<=c.visible.x+(1-margin)*c.visible.w&&u.y+u.h<=c.visible.y+(1-margin)*c.visible.h));
            // If an edge could cross a face, cut only the paper, preserving the photo.
            if(safe)l.frameCut=cut;
          }
        }
        sl.layers.filter(l=>l.frameCaption).forEach(l=>{l.color=captionInk(bg)});
      }
      const sig=signature(slides);
      const visual=visualSignature(slides);
      const structure=slides.map(sl=>sl.layers.filter(l=>l.type==='img').length).join(',');
      const opener=slides[0]?.layers.filter(l=>l.type==='img').sort((a,b)=>b.w*b.h-a.w*a.h)[0]?.photo.id;
      const fill=slides.reduce((n,sl)=>n+sl.layers.filter(l=>l.type==='img').reduce((sum,l)=>sum+l.w*l.h/(W*H),0),0)/Math.max(1,slides.length);
      let score=totalFit/Math.max(fitCount,1)*12 + random()*4;
      if(editorial){
        score+=fill*25;
        if(photos.length>1&&slides.every(sl=>sl.layers.filter(l=>l.type==='img').length===1))score-=22;
        if(recentStructures.includes(structure))score-=35;
        if(photos.length>2&&recentOpeners.includes(opener)&&!wantedHero)score-=8;
      }
      if (previous?.signature===sig) score-=100;
      if (previous?.layouts?.join('|')===slides.map(sl=>sl.frameLayout).join('|')) score-=60;
      if(previous?.visualSignature===visual)score-=120;
      const shapes=slides.filter(sl=>!sl.storySpan).map(geometry);
      const opening=shapes[0],lastOpening=previous?.openingGeometry;
      if(lastOpening)score+=Math.min(.2,distance(opening,lastOpening))*80;
      candidates.push({slides,familyId:family.id,familyName:family.name,signature:sig,visualSignature:visual,openingGeometry:opening,recentGeometry:[...(previous?.recentGeometry||[]),...shapes].slice(-32),recentFamilies:[...recent.filter(id=>id!==family.id),family.id].slice(-3),recentStructures:[...recentStructures,structure].slice(-6),recentOpeners:[...recentOpeners,opener].filter(Boolean).slice(-3),score});
    }
    candidates.sort((a,b)=>b.score-a.score);
    return candidates[0];
  }
  return {generate, crop, canSpread, signature, visualSignature, geometry, distance, captionLines, heroScore, captionInk};
});

;
/* Template selection owns only temporary previews. ImportController owns Files and commits. */
const FrameJourney = (() => {
  const catalog=window.FRAME_TEMPLATE_CATALOG,engine=window.FrameTemplateEngine;
  let session=null;
  const modal=document.createElement('div');modal.id='templateJourney';modal.hidden=true;
  modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','journeyTitle');
  modal.innerHTML=`<section class="journeyPanel"><header><div><small>FRAME / COLECCIONES</small><h2 id="journeyTitle">Plantillas</h2></div><button id="journeyCancel" aria-label="Cancelar selección de template">Cerrar</button></header><p id="journeyStatus" role="status"></p><p class="journeyHelp">Elige una estética. El encuadre puede cambiar al proteger rostros.</p><button id="journeyCuts" type="button" aria-pressed="false">Rasgadas y cortes · Nueva serie</button><div class="journeyFilters" role="group" aria-label="Filtrar templates"><button data-filter="retro" aria-pressed="false">Vintage y retro</button><button data-filter="editorial">Editorial y collage · Nueva serie</button><button data-filter="minimal">Minimalistas</button><button data-filter="mosaic">Mosaicos</button><button data-filter="panorama">Panorámicas</button></div><label class="journeyFormat">Formato<select id="journeyFormat" aria-label="Formato de vista previa"></select></label><button id="journeyPreview" disabled>Recorrer colección elegida</button><input id="journeySearch" type="search" aria-label="Buscar colecciones" placeholder="Buscar por nombre o estilo…"><div id="journeyCards"></div><button id="journeyMore">Ver todos los templates</button><details class="journeyLocation"><summary>¿Incluir locación? <span>Opcional</span></summary><label>Mostrar una sola vez<select id="journeyLocation"><option value="off">Sin locación</option><option value="first">En la primera página</option><option value="middle">En el medio</option><option value="last">Al final</option></select></label><label>Lugar <input id="journeyPlace" maxlength="80" placeholder="Automático desde tus fotos"></label><small>Usamos el GPS de las fotos, si está disponible. Puedes escribir el lugar. Se procesa en este dispositivo.</small></details><footer><p id="journeyChoice" aria-live="polite">Preparando vistas previas…</p><div><button id="journeySurprise" disabled>Sorpréndeme</button><button id="journeyCreate" disabled>Crear carrusel ✦</button></div><small>Después ajustaremos composición y encuadres.</small></footer></section>`;
  document.body.append(modal);
  const format=modal.querySelector('#journeyFormat');FrameFormats.options.forEach(f=>format.append(new Option(f.name,f.id)));format.onchange=()=>{if(session?.photos){session.designs.clear();renderCards(session)}};
  const search=modal.querySelector('#journeySearch');search.style.cssText='width:100%;box-sizing:border-box;margin-bottom:14px;min-height:44px;font-size:16px';
  const searchable=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  search.oninput=()=>{if(session){session.search=search.value;session.all=!!session.search;session.cuts=false;session.filter=null;if(session.ranked)renderCards(session)}};
  const q=id=>modal.querySelector('#'+id);
  const css=document.createElement('style');css.textContent=`
  #templateJourney[hidden]{display:none!important}#templateJourney{position:fixed;inset:0;z-index:2147483000;background:#0b0b0e;overflow:auto;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom));color:#f4f1e9;overscroll-behavior:contain}.journeyPanel{max-width:860px;margin:auto}.journeyPanel header{display:flex;justify-content:space-between;align-items:center;gap:12px}.journeyPanel header small{font-size:10px;letter-spacing:.18em;color:#aaa}.journeyPanel h2{font:32px Georgia,serif;margin:10px 0}.journeyPanel button,.journeyPanel select,.journeyPanel input{min-height:44px;font:inherit;border:1px solid #424246;border-radius:12px;background:#202023;color:#f4f1e9;padding:10px 14px}.journeyPanel header button{font-size:12px}.journeyHelp,#journeyStatus{font-size:13px;color:#b5b5b9;line-height:1.5}.journeyHelp{margin:5px 0 18px}#journeyCards{display:grid;grid-template-columns:1fr;gap:14px}.journeyTemplate{text-align:left;overflow:hidden;position:relative}.journeyTemplate[aria-pressed=true]{border-color:#eee!important;box-shadow:0 0 0 1px #eee}.journeyTemplate strong{display:block;margin:10px 0 4px;font-size:17px}.journeyTemplate small{display:block;font-size:12px;color:#bababe;line-height:1.5}.journeyPreviews{display:flex;gap:5px;overflow:hidden}.journeyPage{position:relative;overflow:hidden;aspect-ratio:4/5;flex:0 0 calc((100% - 10px)/3);border-radius:1px}.journeyPage img{position:absolute;object-fit:cover;max-width:none}.journeyTag{display:block;font-size:10px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:8px;color:#f2d4b1}#journeyCuts{width:100%;margin:0 0 14px;border-color:#938679;background:#2a2420}#journeyCuts[aria-pressed=true]{background:#ece4d7;color:#201b16}#journeyMore{width:100%;margin:14px 0}.journeyLocation{border-top:1px solid #333;padding:14px 0}.journeyLocation summary{cursor:pointer;font-size:14px;min-height:32px}.journeyLocation summary span{color:#939399;font-size:11px}.journeyLocation label{display:grid;gap:6px;font-size:12px;margin:10px 0}.journeyLocation select,.journeyLocation input{width:100%;box-sizing:border-box;font-size:16px}.journeyLocation small,.journeyPanel footer>small{display:block;font-size:11px;color:#a2a2a8;line-height:1.5}.journeyPanel footer{position:sticky;bottom:-12px;background:#111114;padding:10px 0 calc(12px + env(safe-area-inset-bottom));border-top:1px solid #444;backdrop-filter:blur(18px)}.journeyPanel footer>div{display:grid;grid-template-columns:1fr 1.4fr;gap:8px}.journeyPanel footer small{margin-top:8px}#journeyCreate{background:#efece4;color:#141416;font-weight:700}.journeyPanel button:disabled{opacity:.4}#journeyChoice{font-size:12px;margin:0 0 8px}.journeyIntro{font-size:12px;color:#aaa;line-height:1.6;margin:0 0 18px}.journeyEditorHint{font-size:12px;color:#aaa;padding:0 16px 8px;line-height:1.5}@media(min-width:650px){#journeyCards{grid-template-columns:1fr 1fr}.journeyPanel footer{padding:14px}.journeyPanel h2{font-size:38px}}
  `;css.textContent+=`.journeyFilters{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}.journeyFilters button{font-size:12px;padding:0 10px}.journeyFilters button[aria-pressed=true]{background:#ece8dd;color:#111}.journeyFormat{display:flex;align-items:center;gap:12px;margin-bottom:12px;font-size:12px}.journeyFormat select{flex:1}#journeyPreview{width:100%;margin-bottom:12px;font-size:12px}#journeyLargePreview{max-width:580px;width:calc(100% - 24px);max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;background:#161619;color:#eee;border:1px solid #555;border-radius:18px;padding:14px}#journeyLargePreview::backdrop{background:#000d}#journeyLargePreview header{position:sticky;top:-14px;background:#161619;z-index:20;padding:10px 0}#largePreviewPages{display:grid;gap:16px;margin:16px 0}#largePreviewPages .journeyPage{display:block;width:100%}#chooseLargePreview{width:100%}`;document.head.append(css);
  function finish(value){
    const current=session;if(!current)return;
    session=null;modal.hidden=true;
    // Hidden previews must not retain another decoded copy of every original.
    modal.querySelectorAll('.journeyPage img').forEach(im=>im.removeAttribute('src'));
    if(preview.open)preview.close();q('largePreviewPages').replaceChildren();q('journeyCards').replaceChildren();current.designs.clear();delete current.photos;
    current.urls.forEach(url=>URL.revokeObjectURL(url));
    document.body.style.overflow=current.overflow;
    current.focus?.focus?.({preventScroll:true});current.resolve(value);
  }
  function answers(familyId){
    const position=q('journeyLocation').value;
    return {familyId,format:format.value,purpose:'story',vibe:'natural',density:familyId==='contact_press'||familyId==='museum_notes'?'rich':'balanced',location:position==='off'?'no':'yes',locationPosition:position==='off'?'last':position,locationText:q('journeyPlace').value.trim()};
  }
  q('journeyCancel').onclick=()=>finish(null);
  q('journeyCreate').onclick=()=>{if(session?.selected)finish(answers(session.selected))};
  q('journeySurprise').onclick=()=>{const rows=session&&visible(session);if(rows?.length)finish(answers(rows[Math.floor(Math.random()*rows.length)].id))};
  q('journeyMore').onclick=()=>{if(session){search.value='';session.search='';session.all=session.cuts||session.filter?false:!session.all;session.cuts=false;session.filter=null;renderCards(session)}};
  q('journeyCuts').onclick=()=>{if(session?.ranked){search.value='';session.search='';session.cuts=!session.cuts;session.all=false;session.filter=null;renderCards(session)}};
  modal.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!preview.open){event.preventDefault();event.stopPropagation();finish(null)}
    if(event.key==='Tab'){
      const els=[...modal.querySelectorAll('button,input,select,summary')].filter(el=>!el.disabled&&el.getClientRects().length),first=els[0],last=els.at(-1);
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
    }
  });
  function rank(photos){
    const wide=photos.filter(p=>p.aspect>1.5).length,portrait=photos.filter(p=>p.aspect<.9).length;
    return catalog.families.map(f=>({ ...f,match:
      (FrameTemplateLayouts.featured.includes(f.id)?25:0)+(f.collection==='retro_collage'&&photos.length>=3?28:0)+(f.id==='gallery_book'?8:0)+(f.id==='editorial_pair'?6:0)+
      (f.id==='continuous'?(wide?14:-100):0)+
      (f.id==='museum_notes'&&photos.length>=9?13:0)+
      (f.id==='contact_press'&&photos.length>=12?12:0)+
      (f.id==='column_house'&&portrait>photos.length*.6?11:0)+
      (f.id==='color_editorial'?5:0)
    })).sort((a,b)=>b.match-a.match);
  }
  const minimal=new Set(['gallery_book','full_bleed','offset_studies','margin_notes','linen_album','cinema_club']);
  function visible(current){return current.ranked.filter(f=>(!current.search||searchable(f.name+' '+f.description).includes(searchable(current.search)))&&(!current.cuts||f.cutStyle)&&(!current.filter||(current.filter==='retro'?f.collection==='retro_collage':current.filter==='editorial'?FrameTemplateLayouts.editorial.includes(f.id):current.filter==='minimal'?minimal.has(f.id):current.filter==='panorama'?f.id==='continuous'||f.crossPage:f.variants.some(v=>v.photoCount>=4)))).filter((_,i)=>current.search||current.cuts||current.filter||current.all||i<8)}
  modal.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{if(!session?.ranked)return;session.filter=session.filter===b.dataset.filter?null:b.dataset.filter;session.cuts=false;session.all=false;renderCards(session)});
  const preview=document.createElement('dialog');preview.id='journeyLargePreview';preview.innerHTML='<header><b id="largePreviewTitle"></b><button id="closeLargePreview">Cerrar</button></header><div id="largePreviewPages"></div><button id="chooseLargePreview">Usar esta colección</button>';modal.append(preview);
  q('closeLargePreview').onclick=()=>preview.close();q('chooseLargePreview').onclick=()=>{preview.close();q('journeyCreate').click()};
  q('journeyPreview').onclick=()=>{if(!session?.selected)return;const card=modal.querySelector('[data-family="'+session.selected+'"]');q('largePreviewTitle').textContent=card.querySelector('strong').textContent;const pages=q('largePreviewPages');pages.replaceChildren(...session.designs.get(session.selected).slides.map(previewPage));preview.showModal()};
  function previewPage(sl){
        const [W,H]=FrameFormats.dimensions(format.value),page=document.createElement('span');page.className='journeyPage';page.style.background=sl.bg;page.style.filter=FrameFinish.filter(S.finish,S.finishIntensity??100);page.style.aspectRatio=W+'/'+H;page.style.setProperty('--page-ratio',W/H);
        for(const layer of [...sl.layers].filter(l=>!l.hidden).sort((a,b)=>a.z-b.z)){
          const box=document.createElement('span');box.style.cssText=`position:absolute;left:${layer.x/W*100}%;top:${layer.y/H*100}%;width:${layer.w/W*100}%;height:${(layer.h||layer.size)/H*100}%;transform:rotate(${layer.rot||0}deg);overflow:hidden;`;
          if(layer.frameCut)box.style.clipPath=FrameCuts.css(layer.frameCut);
          if(layer.type==='img'){const im=document.createElement('img'),g=FrameCrop.geometry(layer,layer.w,layer.h);im.src=layer.photo.url;im.alt='';im.style.cssText=`position:absolute;left:${g.x/layer.w*100}%;top:${g.y/layer.h*100}%;width:${g.w/layer.w*100}%;height:${g.h/layer.h*100}%;`;box.append(im);if(layer.frameBorder)box.style.outline='1px solid '+layer.frameBorderColor}
          else if(layer.type==='deco'){box.style.background=layer.color;box.style.borderRadius=layer.kind==='circle'?'50%':'0'}
          else{box.textContent=layer.text;box.style.fontFamily=ff(layer.font);box.style.color=layer.color;box.style.fontSize='5px'}
          page.append(box);
        }
    return page;
  }
  const polish=document.createElement('style');polish.textContent=`.journeyPanel h2{font-size:30px;font-weight:400;letter-spacing:-.025em;line-height:1.1}.journeyTemplate{padding:12px!important;background:#18181c!important;border-radius:16px!important}.journeyTemplate[aria-pressed=true]:after{content:'Elegida';position:absolute;right:16px;top:12px;border-radius:6px;background:#eeeae2;color:#202024;font-size:10px;padding:4px 7px}.journeyTag{padding-right:55px;font-size:9px}.journeyTemplate strong{font:22px Georgia,serif!important;margin:14px 0 6px}.journeyTemplate small{font-size:12px!important;color:#a5a4ab}.journeyPreviews{gap:7px}.journeyPage{flex-basis:calc((100% - 14px)/3)}#journeyLargePreview{padding:16px;background:#111114;border:1px solid #414149;color:#eee;border-radius:20px;width:calc(100vw - 16px);max-width:760px;max-height:calc(100dvh - 24px)}#largePreviewPages{display:flex;overflow:auto;scroll-snap-type:x mandatory;gap:12px;padding:16px 0}#largePreviewPages .journeyPage{flex:0 0 min(84%,340px,calc(65dvh * var(--page-ratio,.8)));scroll-snap-align:center}#journeyLargePreview header{display:flex;align-items:center;justify-content:space-between;gap:8px}#journeyLargePreview button{min-height:44px;background:#efebe3;color:#19191c;border:0;border-radius:10px;padding:0 12px}#chooseLargePreview{width:100%}@media(min-width:700px){#journeyCards{grid-template-columns:1fr 1fr}}`;document.head.append(polish);
  const premiumGrid=document.createElement('style');premiumGrid.textContent=`#journeyCards{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.journeyTemplate{padding:8px!important;min-width:0;align-self:start}.journeyPreviews .journeyPage{flex:0 0 100%;border-radius:8px}.journeyTemplate strong{font-size:17px!important;line-height:1.15;margin:9px 0 4px}.journeyTemplate small{font-size:11px!important;line-height:1.35}.journeyTag{font-size:8px;padding-right:0;margin-bottom:5px}.journeyTemplate[aria-pressed=true]:after{top:28px;right:12px}.premiumTemplateMeta{margin-top:6px;color:#d3c7b5}.journeyTemplate:focus-visible{outline:2px solid #f2dfc2;outline-offset:2px}@media(max-width:320px){#journeyCards{grid-template-columns:1fr}}`;document.head.append(premiumGrid);
  const filters=modal.querySelector('.journeyFilters');filters.append(q('journeyCuts'));q('journeyCuts').textContent='Rasgadas';
  const tools=document.createElement('div');tools.className='journeyCompactTools';format.closest('label').before(tools);tools.append(search,format.closest('label'));
  const footer=modal.querySelector('footer');footer.insertBefore(q('journeyPreview'),footer.firstChild);
  const compact=document.createElement('style');compact.textContent=`#templateJourney .journeyPanel h2{font-size:26px;margin:4px 0 8px}#templateJourney .journeyHelp{font-size:11px;margin:2px 0 8px}#journeyStatus{margin:5px 0;font-size:12px}.journeyFilters{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:thin;gap:6px;margin-bottom:8px}.journeyFilters button,#journeyCuts{flex:0 0 auto;width:auto;white-space:nowrap;margin:0;min-height:44px;font-size:11px;padding:0 10px}.journeyCompactTools{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin-bottom:10px}.journeyCompactTools #journeySearch{margin:0!important;min-width:0}.journeyCompactTools .journeyFormat{margin:0;display:block;font-size:0;min-width:0}.journeyCompactTools select{width:100%;min-height:44px;font-size:13px;padding:0 5px}.journeyPanel footer{padding:6px 0 calc(6px + env(safe-area-inset-bottom))}.journeyPanel footer #journeyPreview{margin:0 0 5px;min-height:36px;padding:4px}.journeyPanel footer>small{display:none}.journeyTemplate strong{font-size:16px!important}.journeyTemplate .journeyTag{display:none}.journeyTemplate[aria-pressed=true]:after{top:12px;right:12px}`;document.head.append(compact);
  function renderCards(current){
    if(session!==current)return;
    q('journeyCards').replaceChildren();
    q('journeyCuts').setAttribute('aria-pressed',String(!!current.cuts));
    const rows=visible(current);modal.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(current.filter===b.dataset.filter)));
    if(!rows.some(f=>f.id===current.selected))current.selected=rows[0]?.id||null;
    for(const [index,family] of rows.entries()){
      const card=document.createElement('button');card.type='button';card.className='journeyTemplate';card.dataset.family=family.id;
      card.setAttribute('aria-pressed',String(current.selected===family.id));card.setAttribute('aria-label',family.name);
      const tag=document.createElement('span');tag.className='journeyTag';tag.textContent=family.collection==='retro_collage'?'Vintage · Collage':family.collection==='editorial_collage'?'Nueva serie · Editorial y collage':family.cutStyle?'Rasgadas y cortes':index===0?'Recomendado para tus fotos':'Colección '+String(index+1).padStart(2,'0');
      const previews=document.createElement('span');previews.className='journeyPreviews';previews.setAttribute('aria-hidden','true');
      let design=current.designs.get(family.id);
      if(!design){design=engine.generate({catalog,photos:current.photos,familyId:family.id,brief:answers(family.id),seed:current.seed,backgroundMode:S.frameBackground||'collection',backgroundColor:S.frameBackgroundColor,frameTreatment:S.frameTreatment||'gallery',format:format.value});current.designs.set(family.id,design)}
      const first=design.slides[0];if(first)previews.append(previewPage(first));
      const title=document.createElement('strong');title.textContent=family.name;
      const desc=document.createElement('small');desc.textContent=family.description;const meta=document.createElement('small');meta.className='premiumTemplateMeta';meta.textContent=format.value+' · '+design.slides.length+' pág. · '+current.photos.length+' fotos';desc.append(meta);
      card.append(tag,previews,title,desc);
      card.onclick=()=>{current.selected=family.id;modal.querySelectorAll('[data-family]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.family===family.id)));q('journeyChoice').textContent=family.name+' · '+current.photos.length+' fotos'};
      q('journeyCards').append(card);
    }
    q('journeyMore').textContent=current.all||current.cuts||current.filter?'Ver recomendados':'Explorar los '+catalog.families.length+' templates';
    q('journeyMore').hidden=false;q('journeyPreview').disabled=q('journeyCreate').disabled=q('journeySurprise').disabled=!rows.length;
    q('journeyChoice').textContent=rows.length?current.ranked.find(f=>f.id===current.selected)?.name+' · '+current.photos.length+' fotos':'No hay colecciones con ese nombre o estilo.';
  }
  function open(){
    if(session)throw Error('Template selection already active');
    let resolve;const promise=new Promise(r=>resolve=r);
    const current={resolve,urls:[],overflow:document.body.style.overflow,focus:document.activeElement,designs:new Map(),seed:Date.now()>>>0};session=current;search.value='';format.value=S.frameFormat||'4:5';q('journeyPreview').disabled=true;
    modal.hidden=false;modal.scrollTop=0;document.body.style.overflow='hidden';
    q('journeyCuts').setAttribute('aria-pressed','false');q('journeyCards').replaceChildren();q('journeyStatus').textContent='Preparando tus fotos…';q('journeyChoice').textContent='Preparando vistas previas…';
    q('journeyCreate').disabled=q('journeySurprise').disabled=true;modal.querySelectorAll('[data-filter]').forEach(b=>b.disabled=true);q('journeyCuts').disabled=true;q('journeyMore').hidden=true;
    q('journeyLocation').value=S.frameLocation?.enabled?S.frameLocation.position:'off';q('journeyPlace').value=S.frameLocation?.source==='manual'?S.frameLocation.text:'';
    q('journeyCancel').focus({preventScroll:true});return {current,promise};
  }
  function ready(current,photos){if(session!==current)return;modal.querySelectorAll('[data-filter]').forEach(b=>b.disabled=false);q('journeyCuts').disabled=false;current.photos=photos;current.ranked=rank(photos);current.selected=current.ranked[0].id;q('journeyStatus').textContent=photos.length+' fotos · Vistas previas con tus imágenes';renderCards(current)}
  async function prepareSaved(photos,current){
    const rows=[];
    for(const photo of photos){
      if(session!==current)return [];
      const im=await loadImage(photo.url),cv=document.createElement('canvas'),scale=Math.min(1,640/Math.max(im.naturalWidth,im.naturalHeight));cv.width=Math.max(1,Math.round(im.naturalWidth*scale));cv.height=Math.max(1,Math.round(im.naturalHeight*scale));cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
      const blob=await new Promise(resolve=>cv.toBlob(resolve,'image/jpeg',.88));im.removeAttribute('src');cv.width=cv.height=0;if(session!==current)return [];if(!blob)throw Error('Preview unavailable');const url=URL.createObjectURL(blob);current.urls.push(url);rows.push({...photo,url});await new Promise(resolve=>setTimeout(resolve,0));
    }return rows;
  }
  async function prepare(files,current){
    const photos=await prepareSaved(S.photos,current);
    // Decode sequentially and sample only 42px. No face detector, GPS or full analysis here.
    for(let i=0;i<files.length;i++){
      if(session!==current)return;
      const file=files[i],url=URL.createObjectURL(file);current.urls.push(url);
      const im=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(Error('No se pudo abrir '+file.name));image.src=url});
      if(session!==current)return;
      const cv=document.createElement('canvas');cv.width=cv.height=42;const ctx=cv.getContext('2d');ctx.drawImage(im,0,0,42,42);
      const width=im.naturalWidth,height=im.naturalHeight,dominantColors=FramePhotoColors.extract(ctx.getImageData(0,0,42,42).data);
      const scale=Math.min(1,640/Math.max(width,height));cv.width=Math.max(1,Math.round(width*scale));cv.height=Math.max(1,Math.round(height*scale));ctx.drawImage(im,0,0,cv.width,cv.height);
      const blob=await new Promise(resolve=>cv.toBlob(resolve,file.type==='image/jpeg'?'image/jpeg':'image/png',.88));
      im.removeAttribute('src');cv.width=cv.height=0;URL.revokeObjectURL(url);
      if(session!==current)return;
      if(!blob)throw Error('No se pudo preparar la vista previa de '+file.name);
      const previewUrl=URL.createObjectURL(blob);current.urls.push(previewUrl);
      photos.push({id:'preview_'+i,name:file.name,url:previewUrl,width,height,aspect:width/height,dominantColors});
      q('journeyStatus').textContent=files.length+' fotos seleccionadas · '+(i+1)+'/'+files.length;
      await new Promise(r=>setTimeout(r,0));
    }
    ready(current,photos);
  }
  function selectFiles(files){const {current,promise}=open();void prepare(files,current).catch(error=>{if(session===current){q('journeyStatus').textContent=error.message+'. Cierra y elige imágenes compatibles.';q('journeyChoice').textContent='Tu proyecto se conserva.'}});return promise}
  function choose(photos){const {current,promise}=open();void prepareSaved(photos,current).then(rows=>ready(current,rows)).catch(()=>finish(null));return promise}
  return {selectFiles,choose};
})();

;
/* Application adapter for the catalog engine; no legacy generation or file listeners. */
(() => {
  const catalog = window.FRAME_TEMPLATE_CATALOG;
  const engine = window.FrameTemplateEngine;
  let generation = 0;
  function buildStory() {
    if (!S.photos?.length) return;
    const seed = (Date.now() + (++generation) * 7919 + Math.floor(Math.random()*1e6)) >>> 0;
    const pageDesigns=new Map(S.slides.map((sl,index)=>[index,sl.frameDesignOverride]).filter(([,v])=>v));
    const pageColors=new Map(S.slides.map((sl,index)=>[index,sl.frameBackgroundOverride]).filter(([,v])=>v));
    const fixed=S.slides.map((sl,index)=>({sl,index})).filter(x=>x.sl.frameLocked||x.sl.layers.some(l=>l.type==='img'&&l.locked));
    const retained=new Set(fixed.flatMap(x=>x.sl.layers.filter(l=>l.type==='img').map(l=>l.photo.id)));
    const available=S.photos.filter(p=>!retained.has(p.id)&&!(S.frameInactivePhotoIds||[]).includes(p.id));
    const result = engine.generate({catalog, photos:available, brief:{...S.frameBrief,...(FrameNarrative.directions[S.frameNarrative]||{})},
      familyId:S.frameTemplateFamily, previous:S.frameLastDesign, seed, caption:S.frameCaption,heroPhotoId:S.heroPhotoId,backgroundMode:S.frameBackground,frameTreatment:S.frameTreatment,backgroundColor:S.frameBackgroundColor,format:S.frameFormat});
    result.slides.forEach(sl => {
      const photo = sl.layers.find(l=>l.type==='img')?.photo;
      sl.palette = palFromPhoto(photo);
    });
    fixed.forEach(({sl,index})=>result.slides.splice(Math.min(index,result.slides.length),0,sl));
    result.slides.forEach((sl,index)=>{const override=sl.frameBackgroundOverride||pageColors.get(index);if(override){sl.frameBackgroundOverride=override;FramePhotoColors.paint(sl,FramePhotoColors.resolve(override.mode,FramePhotoColors.pagePhotos(sl),override.color,catalog.families.find(f=>f.id===sl.frameFamily)))}});
    result.slides.forEach((sl,index)=>{if(fixed.some(x=>x.sl===sl))return;const settings=pageDesigns.get(index)||S.frameDesign;if(pageDesigns.has(index))sl.frameDesignOverride=clone(settings);FrameDesign.apply(sl,settings)});
    S.slides = FrameNarrative.sequence(result.slides,S.frameNarrative);
    S.frameArtDirection = result.familyId||S.frameArtDirection;
    S.frameLastDesign = {dir:S.frameArtDirection,signature:engine.signature(result.slides),visualSignature:engine.visualSignature(S.slides),openingGeometry:engine.geometry(S.slides[0]||{layers:[]}),recentGeometry:result.recentGeometry||S.frameLastDesign?.recentGeometry||[],layouts:result.slides.map(sl=>sl.frameLayout),recentFamilies:result.recentFamilies||S.frameLastDesign?.recentFamilies||[],recentStructures:result.recentStructures||[],recentOpeners:result.recentOpeners||[]};
    S.currentSlide = Math.min(S.currentSlide||0,S.slides.length-1); S.selected = null; S.selectedType = null;
  }
  window.FRAME_togglePageLock = index => {
    const sl=S.slides[index];if(!sl)return;pushHistory();
    const locked=!sl.frameLocked;
    S.slides.filter(p=>p===sl||(sl.storySpan&&p.storySpan?.photoId===sl.storySpan.photoId)).forEach(p=>p.frameLocked=locked);
    renderAll();saveProject();toast(locked?'Esta página se conserva en Otra opción':'Página liberada');
  };
  window.FRAME_generateStory = buildStory;
  window.FRAME_rebuildStory = () => {
    if (!S.photos?.length || window.framePhotoImport?.active) return;
    pushHistory(); buildStory(); renderAll(); saveProject();
    toast('Otra composición lista ✦');
  };

  const bar = document.createElement('div');
  bar.className = 'templateBar';
  const label = document.createElement('label'); label.htmlFor='templateFamily'; label.textContent='Estilo';
  const select = document.createElement('select'); select.id='templateFamily';
  select.append(new Option('Sorpréndeme · todas las colecciones',''));
  catalog.families.forEach(f=>select.append(new Option(f.name,f.id)));
  const notes = document.createElement('details'); notes.className='templateNotes';
  const summary = document.createElement('summary'); summary.textContent='Nota al pie';
  const input = document.createElement('input'); input.id='templateCaption'; input.maxLength=120;
  input.placeholder='Una nota breve para este álbum'; input.setAttribute('aria-label','Nota al pie del álbum');
  notes.append(summary,input); bar.append(label,select,notes);
  const finish=document.createElement('details');finish.className='editorialFinish';
  finish.innerHTML='<summary>Fondo y marco</summary><div class="finishControls"><label>Fondo<select id="frameBackground" aria-label="Modo de fondo"><option value="auto">Desde tus fotos</option><option value="white">Blanco</option><option value="black">Negro</option><option value="custom">Color elegido</option></select></label><label>Marco<select id="frameTreatment" aria-label="Marco editorial"><option value="gallery">Galería</option><option value="mat">Paspartú</option><option value="fine">Filete fino</option><option value="print">Papel fotográfico</option><option value="darkroom">Montaje negro</option></select></label></div>';
  bar.append(finish);
  const collectionNote=document.createElement('p');collectionNote.className='collectionNote';collectionNote.id='collectionNote';collectionNote.setAttribute('aria-live','polite');bar.insertBefore(collectionNote,notes);
  const location=document.createElement('details');location.className='editorialFinish';
  location.innerHTML='<summary>Locación</summary><div class="locationControls"><label for="locationPosition">Una sola nota</label><select id="locationPosition"><option value="off">Sin locación</option><option value="first">En la primera</option><option value="middle">En el medio</option><option value="last">Al final</option></select><label for="locationText">Lugar</label><input id="locationText" maxlength="80" placeholder="Escribe el lugar" autocomplete="off"><p id="locationStatus" class="locationHint" role="status"></p><p class="locationHint">Localidades aproximadas · <a href="https://www.geonames.org/" target="_blank" rel="noopener">GeoNames</a> / <a href="https://github.com/lutangar/cities.json" target="_blank" rel="noopener">cities.json</a> · CC BY 4.0. Sin enviar coordenadas.</p></div>';
  bar.append(location);
  let locationBusy=false;
  async function changeLocation(event){
    if($('#locationPosition').disabled||locationBusy)return;
    pushHistory();const position=$('#locationPosition').value,text=FramePhotoLocation.clean($('#locationText').value);
    const source=event.target.id==='locationText'?'manual':S.frameLocation?.source||'gps';
    const config={...(S.frameLocation||{}),enabled:position!=='off',position:position==='off'?'last':position,text,source};
    const project=S;S.frameLocation=config;
    S.frameBrief={...(S.frameBrief||{}),location:position==='off'?'no':'yes',locationPosition:config.position,locationText:source==='manual'?text:''};
    renderAll();
    if(config.enabled&&source==='gps'&&S.photos.some(photo=>!photo.locationScanned)){
      locationBusy=true;$('#locationPosition').disabled=$('#locationText').disabled=true;
      try{
        const summary=await FramePhotoLocation.enrichSaved(project.photos,message=>{$('#locationStatus').textContent=message},window.exifr,FramePhotoStore);
        if(S===project&&S.frameLocation===config)Object.assign(config,summary);
      }catch(error){console.warn('Location lookup failed',error);if(S===project&&S.frameLocation===config)toast('No pude leer la locación. Puedes escribir el lugar.')}
      finally{locationBusy=false;$('#locationPosition').disabled=$('#locationText').disabled=!!window.framePhotoImport?.active}
    }
    if(S===project){renderAll();saveProject()}
  }
  document.querySelector('.quickbar')?.after(bar);
  const hint=document.createElement('p');hint.className='journeyEditorHint';hint.textContent='03 · Ajusta y comparte · Toca una foto para reencuadrar. Otra opción cambia la composición de tu template.';bar.after(hint);
  $('#locationPosition').onchange=changeLocation;$('#locationText').onchange=changeLocation;
  for(const [id,key] of [['frameTreatment','frameTreatment']]){
    $('#'+id).onchange=e=>{if(e.target.disabled||!S.photos.length)return;pushHistory();S[key]=e.target.value;buildStory();renderAll();saveProject()};
  }
  const colorMenu=document.createElement('div');colorMenu.className='photoColorMenu';
  colorMenu.innerHTML='<label for="backgroundScope">Aplicar fondo a</label><select id="backgroundScope"><option value="page">Esta página</option><option value="all">Todo el carrusel</option></select><p id="backgroundSource" class="locationHint"></p><div id="backgroundSwatches" class="backgroundSwatches" aria-label="Colores extraídos de tus fotos"></div><p class="locationHint">Los colores se extraen de las imágenes. Cambiar el fondo conserva el encuadre.</p>';
  finish.append(colorMenu);
  const scope=colorMenu.querySelector('#backgroundScope'),swatches=colorMenu.querySelector('#backgroundSwatches');
  function syncBackground(){
    const sl=S.slides[S.currentSlide||0],all=scope.value==='all',source=all?S.photos:sl?FramePhotoColors.pagePhotos(sl):[];
    const palette=FramePhotoColors.palette(source),setting=!all&&sl?.frameBackgroundOverride||{mode:S.frameBackground||'auto',color:S.frameBackgroundColor};
    $('#frameBackground').value=setting.mode==='color'?'auto':setting.mode;
    $('#backgroundSource').textContent=palette.length?(all?'Predominantes de todo el carrusel':'Predominantes de la página '+((S.currentSlide||0)+1)):'Los colores aparecerán al analizar tus fotos.';
    swatches.replaceChildren();
    for(const color of palette){const button=document.createElement('button');button.type='button';button.className='backgroundSwatch';button.disabled=scope.disabled;button.dataset.color=color.hex;button.title=color.hex.toUpperCase();button.setAttribute('aria-label','Fondo '+color.hex.toUpperCase());button.setAttribute('aria-pressed',String(!!sl&&sl.bg.toLowerCase()===color.hex));button.style.setProperty('--swatch',color.hex);button.onclick=()=>applyBackground('custom',color.hex);swatches.append(button)}
  }
  function applyBackground(mode,color){if($('#frameBackground').disabled||!S.slides.length)return;if(mode==='custom'&&!color)return;pushHistory();FramePhotoColors.apply(S,{scope:scope.value,mode,color});renderAll();saveProject();toast(scope.value==='all'?'Fondo aplicado al carrusel':'Fondo aplicado a esta página')}
  scope.onchange=syncBackground;$('#frameBackground').onchange=e=>{if(e.target.value==='custom'){syncBackground();return}applyBackground(e.target.value)};
  document.addEventListener('frame:page-change',syncBackground);
  document.addEventListener('frame:import-phase',e=>{scope.disabled=e.detail.phase!=='idle';swatches.querySelectorAll('button').forEach(b=>b.disabled=scope.disabled)});
  const browse=document.createElement('button');browse.type='button';browse.id='browseCollections';browse.className='browseCollections';browse.textContent='Explorar '+catalog.families.length+' colecciones';browse.setAttribute('aria-haspopup','dialog');
  bar.insertBefore(browse,collectionNote);
  browse.textContent='Cambiar template';
  browse.onclick=async()=>{
    if(browse.disabled||!S.photos.length)return;
    const choice=await FrameJourney.choose(S.photos);
    if(!choice)return;
    pushHistory();S.frameTemplateFamily=choice.familyId;S.frameBrief=choice;window.FRAME_setFormat?.(choice.format,false);
    S.frameLocation=FramePhotoLocation.settings(choice,S.photos);
    buildStory();renderAll();saveProject();
  };
  document.addEventListener('frame:import-phase',e=>{browse.disabled=e.detail.phase!=='idle'});
  const supportsCaption = id => [...(catalog.families.find(f=>f.id===id)?.variants||[]),...(catalog.families.find(f=>f.id===id)?.covers||[])].some(v=>v.captionRegion);
  const analysisNotice=document.createElement('p');analysisNotice.id='analysisNotice';analysisNotice.hidden=true;analysisNotice.className='collectionNote';analysisNotice.setAttribute('role','status');analysisNotice.textContent='Conservamos las fotos completas. Revisa los encuadres antes de exportar.';bar.after(analysisNotice);
  function sync() {
    analysisNotice.hidden=!S.photos.some(photo=>photo.faceAnalysisStatus==='unavailable');
    const loc=S.frameLocation;
    $('#locationPosition').value=loc?.enabled?loc.position:'off';
    if(document.activeElement!==$('#locationText'))$('#locationText').value=loc?.text||'';
    $('#locationStatus').textContent=!loc?.enabled?'La locación está desactivada.':loc.text?(loc.source==='gps'?`Localidad cercana al GPS de ${loc.matched}/${loc.total} fotos. Puedes corregir el texto.`:'Tu lugar aparecerá una sola vez, debajo de las fotos.'):'No pudimos obtener una localidad de estas fotos. Escribe el lugar para incluirlo.';
    if(loc?.enabled&&!loc.text)location.open=true;

    select.value=S.frameTemplateFamily||'';
    syncBackground();$('#frameTreatment').value=S.frameTreatment||'gallery';
    if (document.activeElement!==input) input.value=S.frameCaption||'';
    notes.hidden=!supportsCaption(S.frameTemplateFamily||S.frameArtDirection);
    const family=catalog.families.find(f=>f.id===S.frameArtDirection);
    if (family && S.slides.length) {$('#modeLabel').textContent=family.name;collectionNote.textContent=family.description+(S.frameTemplateFamily?' · Otra opción explora esta colección.':' · Otra opción cambia de colección.')}
    else collectionNote.textContent=catalog.families.length+' colecciones · una dirección distinta para tus fotos.';
  }
  select.onchange=()=>{
    if (select.disabled || !S.photos.length) return;
    pushHistory(); S.frameTemplateFamily=select.value; buildStory();renderAll();saveProject();
  };
  input.onchange=()=>{
    if (input.disabled || !S.photos.length) return;
    pushHistory(); S.frameCaption=input.value.trim();
    // Reuse the last design seed is unnecessary: changing a note must preserve geometry.
    S.slides.forEach(sl=>sl.layers=sl.layers.filter(l=>!l.frameCaption));
    const sl=S.slides.find(sl=>sl.frameCaptionRegion);
    if (sl && S.frameCaption) {
      const r=sl.frameCaptionRegion;
      const lines=window.FrameTemplateEngine.captionLines(S.frameCaption);
      const [W,H]=imgSize();const l=makeText(lines,r.x*W,r.y*H,r.w*W,6.5,engine.captionInk(sl.bg),'mono',400,0);
      l.frameCaption=true;l.userTouched=true;sl.layers.push(l);
    }
    renderAll();saveProject();
  };
  document.addEventListener('frame:import-phase',event=>{
    $('#locationPosition').disabled=$('#locationText').disabled=select.disabled=input.disabled=$('#frameBackground').disabled=$('#frameTreatment').disabled=event.detail.phase!=='idle';
  });
  FrameLifecycle.on('afterRender',sync);
  sync();
  const css=document.createElement('style');
  css.textContent=`.templateBar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:0 16px 12px}.collectionNote{width:100%;margin:0 0 3px;font-size:11px;line-height:1.5;color:#a2a2a8}.templateBar label{font-size:11px;color:#999}.templateBar select{appearance:none;-webkit-appearance:none;color-scheme:dark;flex:1;min-width:0;max-width:100%;min-height:40px;color:#eee;background:#151518;border:1px solid #303036;border-radius:12px;padding:0 10px;font:inherit;font-size:12px}.templateBar select option{color:#eee;background:#151518}.templateBar select:disabled{opacity:.45}.templateNotes{width:100%;font-size:11px;color:#aaa}.templateNotes summary{cursor:pointer;padding:4px 0}.templateNotes input{box-sizing:border-box;width:100%;min-height:40px;margin-top:5px;border:1px solid #303036;border-radius:10px;padding:8px 10px;background:#151518;color:#eee;font-size:16px}.emptyStateFast .templateBar{display:none}.slide[data-family] .textLayer{letter-spacing:normal;text-shadow:none}#storyBadge,.storyBadge,.coverageBadge{display:none!important}`;
  css.textContent+='.locationLabel{pointer-events:none;white-space:pre-wrap}.editorialFinish{width:100%;font-size:11px;color:#aaa}.editorialFinish summary{padding:8px 0;cursor:pointer}.finishControls{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:8px 0}.finishControls label{display:grid;gap:6px}.finishControls select{width:100%;min-height:44px}.pagePin{position:absolute;left:10px;top:10px;z-index:207;border-radius:20px;padding:0 12px;min-height:36px;background:#141414b8;color:#fff;font-size:10px;backdrop-filter:blur(12px)}.pagePin[aria-pressed=true]{background:#f5f5f2;color:#111}.slide{border-radius:3px;box-shadow:0 10px 35px #0005}.thumb{border-radius:3px}.miniPage{pointer-events:none}.quickbar button{min-height:46px;transition:background .16s,opacity .16s}.templateBar{gap:6px}.templateNotes summary{padding:6px 0}.logo{letter-spacing:.13em;font-size:18px}.logo b{color:inherit}.studioTop h2{font-family:Georgia,serif;font-weight:400;letter-spacing:-.03em}.sheet button,.editHint button{min-height:44px}.hero{letter-spacing:-.06em}.pickerGrid{transform:none}.pickGlow{display:none}:root{--accent:#ecebe5}button:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid #f1f1ed;outline-offset:3px}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}';
  css.textContent+=`.browseCollections{min-height:42px;border:1px solid #404045;border-radius:12px;background:#202023;color:#ecece8;padding:0 12px;font-size:11px}.collectionLibrary[hidden]{display:none}.collectionLibrary{position:fixed;inset:0;z-index:230;background:#08080bec;display:flex;align-items:flex-start;justify-content:center;padding:12px 12px calc(12px + env(safe-area-inset-bottom));padding-top:max(12px,env(safe-area-inset-top));box-sizing:border-box;overflow:auto}.collectionLibraryPanel{width:100%;max-width:680px;background:#141416;border:1px solid #323235;border-radius:20px;padding:18px;box-sizing:border-box}.libraryHeading{display:flex;justify-content:space-between;align-items:center;gap:12px}.libraryHeading span{font-size:9px;letter-spacing:.18em;color:#a0a098}.libraryHeading h3{font-family:Georgia,serif;font-size:27px;font-weight:400;margin:7px 0}.libraryHeading button{min-height:44px;background:#eee;color:#111;padding:0 13px;border-radius:20px}.libraryIntro{font-size:12px;line-height:1.5;color:#aaa}.collectionAuto{width:100%;min-height:48px;margin:6px 0 16px;border:1px solid #555;border-radius:12px;color:#eee;background:#252526;font-size:12px}.collectionGrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.collectionCard{padding:10px;text-align:left;background:#1d1d20;border:1px solid #353539;border-radius:12px;color:#eee;min-width:0}.collectionCard[aria-pressed=true]{border-color:#f5f4ec;box-shadow:0 0 0 1px #f5f4ec}.collectionDiagram{display:block;position:relative;width:100%;aspect-ratio:4/5;overflow:hidden}.collectionDiagram span{display:block;position:absolute}.collectionCard strong{display:block;font-size:12px;font-weight:600;margin:10px 0 5px}.collectionCard small{display:block;font-size:10px;line-height:1.5;color:#aaa}@media(min-width:600px){.collectionGrid{grid-template-columns:repeat(3,1fr)}}`;
  css.textContent+='.pageShell{flex:none;scroll-snap-align:start}.pageControls{height:44px;display:flex;align-items:center;gap:6px}.pageControls>span{font-size:10px;color:#949499;flex:1}.pageControls .pagePin,.pageControls .badge{position:static;transform:none;min-height:36px;min-width:44px;padding:0 10px;font-size:10px;border:1px solid #38383c;background:#19191b;backdrop-filter:none}.pageControls .pagePin[aria-pressed=true]{background:#efeee8;color:#111}.pageControls .badge{font-size:15px}.pageShell .slide{scroll-snap-align:none}';
  css.textContent+='.photoColorMenu{padding:10px 0}.photoColorMenu>label{display:block;margin:0 0 6px}.photoColorMenu>select{width:100%;min-height:44px}.backgroundSwatches{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.backgroundSwatch{width:44px;height:44px;border:1px solid #ffffff55;background:var(--swatch);border-radius:50%;box-shadow:inset 0 0 0 3px #171719}.backgroundSwatch[aria-pressed=true]{outline:2px solid #f0eee4;outline-offset:2px}.backgroundSwatch:focus-visible{outline:3px solid #fff;outline-offset:3px}';
  document.head.appendChild(css);
  $('.logo').textContent='FRAME';$('#studioScreen h2').textContent='Tu álbum';
})();

;
/* Dedicated crop transaction. Draft changes never touch the project until Done. */
(()=>{
 const css=document.createElement('style');css.textContent='.photoClip{position:absolute;overflow:hidden;touch-action:manipulation}.photoClip>.imgLayer{max-width:none!important;max-height:none!important;margin:0;border-radius:0}.photoEditOverlay{position:fixed;inset:0;z-index:220;display:none;background:#101011;padding:env(safe-area-inset-top) 16px env(safe-area-inset-bottom);box-sizing:border-box}.photoEditOverlay.on{display:flex;flex-direction:column;height:100dvh}.peTop{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:64px}.peTop b{font-size:14px}.peTop button{min-height:44px;padding:0 12px;color:#f7f7f5;font-size:14px}.peTop .peDone{background:#f7f7f5;color:#111;border-radius:24px;font-weight:700}.peStage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:12px 0;background:#080808;border-radius:12px;overflow:hidden}.peFrame{position:relative;overflow:hidden;touch-action:none;user-select:none;outline:1px solid #ffffff30}.peFrame img{position:absolute;max-width:none;max-height:none;user-select:none;-webkit-user-drag:none;pointer-events:none}.peFrame:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent 33.1%,#ffffff25 33.2%,#ffffff25 33.5%,transparent 33.6%,transparent 66.4%,#ffffff25 66.5%,#ffffff25 66.8%,transparent 66.9%),linear-gradient(transparent 33.1%,#ffffff25 33.2%,#ffffff25 33.5%,transparent 33.6%,transparent 66.4%,#ffffff25 66.5%,#ffffff25 66.8%,transparent 66.9%)}.peBottom{padding:12px 0 14px;max-height:40dvh;overflow:auto}.peHint{font-size:11px;text-align:center;color:#999;margin:0 0 12px}.peActions{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.peActions button{min-height:44px;border:1px solid #343436;border-radius:12px;font-size:11px;color:#ddd}.peActions button[aria-pressed=true]{background:#efefec;color:#111;border-color:#efefec}.peSlider{display:flex;gap:12px;align-items:center;margin:12px 0}.peSlider input{flex:1;min-width:0;accent-color:#eee;height:36px}.peSlider span{font-size:11px;color:#bbb}.peHero{width:100%;min-height:44px;border:1px solid #4b4b4d;border-radius:12px;color:#eee;font-size:12px}.peHero:disabled{opacity:.55;cursor:default}.peFrame:focus-visible{outline:2px solid #fff}';document.head.append(css);
 const ov=document.createElement('div');ov.id='photoEditV2';ov.className='photoEditOverlay';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','peTitle');
 ov.innerHTML='<div class="peTop"><button id="peCancel">Cancelar</button><b id="peTitle">Reencuadrar</b><button id="peDone" class="peDone">Listo</button></div><div class="peStage"><div id="peFrame" class="peFrame" tabindex="0" aria-label="Encuadre de la foto; arrastra o usa las flechas"><img id="peImg" alt=""></div></div><div class="peBottom"><p class="peHint">Arrastra la foto · Pellizca para acercar</p><div class="peActions"><button id="peContain">Foto completa</button><button id="peCover">Llenar marco</button><button id="peCenter">Centrar</button></div><div class="peSlider"><span>Zoom</span><input id="peZoom" aria-label="Zoom de la foto" type="range" min="1" max="3" step=".01"><span id="peZoomVal"></span></div><button id="peHero" class="peHero">Usar como portada</button></div>';document.body.append(ov);
 const frame=$('#peFrame'),im=$('#peImg'),zr=$('#peZoom'),pointers=new Map();
 let edit=null,gesture=null,previousFocus=null,oldOverflow=null;
 function paint(){
  if(!edit)return;const area=frame.parentElement,r=edit.draft.w/edit.draft.h;
  const aw=area.clientWidth||300,ah=Math.max(1,(area.clientHeight||350)-24),w=Math.max(1,Math.min(aw-24,ah*r)),h=w/r;
  frame.style.width=w+'px';frame.style.height=h+'px';frame.style.background=edit.bg;frame.style.clipPath=FrameCuts.css(edit.draft.frameCut);
  const g=FrameCrop.geometry(edit.draft,w,h);Object.assign(im.style,{width:g.w+'px',height:g.h+'px',left:g.x+'px',top:g.y+'px'});
  zr.value=edit.draft.zoom;$('#peZoomVal').textContent=Number(edit.draft.zoom).toFixed(2)+'×';
  $('#peContain').setAttribute('aria-pressed',String(edit.draft.fit==='contain'));$('#peCover').setAttribute('aria-pressed',String(edit.draft.fit!=='contain'));
 }
 function open(){
  const l=S.slides?.[S.currentSlide]?.layers.find(l=>l.id===S.selected);if(!l||l.type!=='img')return;
  previousFocus=document.activeElement;oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';closeSheets();
  edit={layer:l,draft:{...l,fit:l.fit||'cover',zoom:l.zoom||1,offX:l.offX||0,offY:l.offY||0},bg:S.slides[S.currentSlide].bg};
  im.src=l.photo.url;im.alt=l.photo.name||'Foto seleccionada';const fixedPhoto=S.heroPhotoId!==l.photo.id&&S.slides.some(sl=>sl.frameLocked&&sl.layers.some(x=>x.type==='img'&&x.photo.id===l.photo.id));$('#peHero').disabled=fixedPhoto;$('#peHero').textContent=fixedPhoto?'Libera esta página para usarla como portada':S.heroPhotoId===l.photo.id?'Portada fijada · liberar':'Usar como portada';
  ov.classList.add('on');requestAnimationFrame(()=>{paint();frame.focus({preventScroll:true})});
 }
 function close(save,hero=false){
  if(!edit)return;
  if(save){
   pushHistory();
   const targets=edit.layer.storySpan?S.slides.flatMap(sl=>sl.layers).filter(l=>l.storySpan&&l.photo.id===edit.layer.photo.id):[edit.layer];
   for(const l of targets)Object.assign(l,{fit:edit.draft.fit,zoom:edit.draft.zoom,offX:edit.draft.offX,offY:edit.draft.offY,userTouched:true});
   if(hero){S.heroPhotoId=S.heroPhotoId===edit.layer.photo.id?null:edit.layer.photo.id;window.FRAME_generateStory()}
  }
  edit=null;gesture=null;pointers.clear();ov.classList.remove('on');document.body.style.overflow=oldOverflow||'';
  if(save){renderAll();saveProject();toast(hero?'Portada actualizada':'Encuadre guardado')}
  if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
 }
 window.FRAME_openPhotoEditor=open;
 $('#peCancel').onclick=()=>close(false);$('#peDone').onclick=()=>close(true);$('#peHero').onclick=()=>close(true,true);
 $('#peContain').onclick=()=>{if(edit){Object.assign(edit.draft,{fit:'contain',zoom:1,offX:0,offY:0});paint()}};
 $('#peCover').onclick=()=>{if(edit){Object.assign(edit.draft,{fit:'cover',zoom:1,offX:0,offY:0});paint()}};
 $('#peCenter').onclick=()=>{if(edit){edit.draft.offX=edit.draft.offY=0;paint()}};
 zr.oninput=()=>{if(!edit)return;const r=frame.getBoundingClientRect(),center={x:r.width/2,y:r.height/2};edit.draft=FrameCrop.pinch(edit.draft,r.width,r.height,+zr.value,center,center);paint()};
 function center(points){return points.reduce((a,p)=>({x:a.x+p.x/points.length,y:a.y+p.y/points.length}),{x:0,y:0})}
 function startGesture(){if(!edit)return;const ps=[...pointers.values()],r=frame.getBoundingClientRect();gesture={draft:{...edit.draft},center:center(ps),dist:ps.length>1?Math.hypot(ps[1].x-ps[0].x,ps[1].y-ps[0].y):0,w:r.width,h:r.height}}
 frame.addEventListener('pointerdown',e=>{if(!edit)return;e.preventDefault();frame.setPointerCapture(e.pointerId);const r=frame.getBoundingClientRect();pointers.set(e.pointerId,{x:e.clientX-r.left,y:e.clientY-r.top});startGesture()});
 frame.addEventListener('pointermove',e=>{if(!edit||!pointers.has(e.pointerId)||!gesture)return;e.preventDefault();const r=frame.getBoundingClientRect();pointers.set(e.pointerId,{x:e.clientX-r.left,y:e.clientY-r.top});const ps=[...pointers.values()],c=center(ps),g=gesture;
  if(ps.length>1&&g.dist){const dist=Math.hypot(ps[1].x-ps[0].x,ps[1].y-ps[0].y);edit.draft=FrameCrop.pinch(g.draft,g.w,g.h,g.draft.zoom*dist/g.dist,g.center,c)}
  else edit.draft={...g.draft,...FrameCrop.pan(g.draft,g.w,g.h,c.x-g.center.x,c.y-g.center.y)};
  paint();
 });
 function end(e){pointers.delete(e.pointerId);if(pointers.size)startGesture();else gesture=null}
 frame.addEventListener('pointerup',end);frame.addEventListener('pointercancel',end);frame.addEventListener('lostpointercapture',end);
 frame.addEventListener('keydown',e=>{if(!edit||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const r=frame.getBoundingClientRect(),d=e.shiftKey?20:5;Object.assign(edit.draft,FrameCrop.pan(edit.draft,r.width,r.height,e.key==='ArrowLeft'?-d:e.key==='ArrowRight'?d:0,e.key==='ArrowUp'?-d:e.key==='ArrowDown'?d:0));paint()});
 ov.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close(false)}if(e.key==='Tab'){const nodes=[...ov.querySelectorAll('button,input,[tabindex="0"]')],first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(paint).observe(frame.parentElement);
 document.addEventListener('click',e=>{if(e.target?.id==='uxEdit'&&S.selectedType==='img'){e.preventDefault();e.stopImmediatePropagation();open()}},{capture:true});
})();

;
/* Progressive controls, reversible proposals and portable project recovery. */
(() => {
  const studio=$('#studioScreen'),bar=studio.querySelector('.templateBar');
  const tools=document.createElement('details');tools.id='albumTools';tools.className='albumTools';
  tools.innerHTML='<summary>Ajustes y proyecto</summary><div class="albumToolsBody"></div>';
  const body=tools.querySelector('div');bar.after(tools);
  for(const el of [...bar.children])if(el.matches('details,#collectionNote'))body.append(el);
  const extra=document.createElement('div');extra.className='albumActions';body.append(extra);
  for(const id of ['textBtn','photoBtn','finishBtn','slidesBtn'])extra.append($('#'+id));
  $('#finishBtn').textContent='Acabado';$('#slidesBtn').textContent='Páginas';body.append(extra);
  const project=document.createElement('div');project.className='projectActions';
  project.innerHTML='<p>Tu proyecto</p><button id="backupProjectBtn">Guardar copia .frame</button><button id="openProjectBtn">Abrir copia</button><small>Incluye tus fotos y ajustes para continuar en otro dispositivo. Hasta 250 MB.</small>';
  body.append(project);bar.after(tools);
  const status=document.createElement('span');status.id='projectStatus';status.setAttribute('role','status');studio.querySelector('.subline').after(status);
  $('#newBtn').textContent='+';$('#fastAdd').textContent='+ Fotos';$('#newBtn').setAttribute('aria-label','Nuevo proyecto');
  $('#undoBtn').setAttribute('aria-label','Deshacer');$('#redoBtn').setAttribute('aria-label','Rehacer');

  const narrative=document.createElement('div');narrative.className='narrativeControls';
  narrative.innerHTML='<label for="albumDirection">Historia del álbum</label><select id="albumDirection"><option value="">Composición original</option></select><p id="narrativeDescription"></p>';
  for(const [value,d] of Object.entries(FrameNarrative.directions))narrative.querySelector('select').append(new Option(d.name,value));
  body.prepend(narrative);
  const compareButton=document.createElement('button');compareButton.id='compareAlbumBtn';compareButton.textContent='Comparar';compareButton.setAttribute('aria-haspopup','dialog');document.querySelector('.quickbar').append(compareButton);
  const dialog=document.createElement('dialog');dialog.id='albumCompare';dialog.setAttribute('aria-labelledby','compareTitle');
  dialog.innerHTML='<div class="compareHeading"><div><small>UN ÁLBUM, TRES MIRADAS</small><h2 id="compareTitle">Encuentra tu ritmo.</h2></div><button id="closeComparison" aria-label="Cerrar comparación">Cerrar</button></div><p class="compareIntro">Compara con tu álbum actual. Tus ajustes se conservan hasta que elijas otra propuesta.</p><div id="albumProposals"></div><div class="compareFooter"><button id="keepCurrentAlbum">Conservar actual</button><button id="applyAlbumProposal">Usar esta opción</button></div>';
  document.body.append(dialog);
  let proposals=[],selected=0,returnFocus=null;
  const blocked=()=>window.framePhotoImport?.active||exportBusy||document.documentElement.dataset.projectBusy==='true';
  function sync(){
    if(S.frameLocation?.enabled&&!S.frameLocation.text)tools.open=true;
    status.hidden=!S.photos.length;
    status.textContent=S.storageReady===false?'Sin guardar':blocked()?'Preparando…':'Guardado';
    status.dataset.saved=String(S.storageReady!==false);status.setAttribute('aria-label',S.storageReady===false?'El proyecto actual no está guardado':'Proyecto guardado en este dispositivo');
    $('#albumDirection').value=S.frameNarrative||'';
    $('#narrativeDescription').textContent=FrameNarrative.directions[S.frameNarrative]?.description||'Elige cómo se recorre tu álbum, además de su estilo visual.';
    for(const id of ['compareAlbumBtn','backupProjectBtn','albumDirection','retrySaveBtn','backupNoticeBtn'])$('#'+id).disabled=blocked()||!S.photos.length;
    $('#openProjectBtn').disabled=blocked();homeOpen.disabled=blocked();
  }
  $('#albumDirection').onchange=()=>{if(blocked()||!S.photos.length)return;pushHistory();S.frameNarrative=$('#albumDirection').value;window.FRAME_generateStory();renderAll()};
  function thumbnail(slide){
    const wrap=document.createElement('div');wrap.className='proposalPage';wrap.style.height=FrameFormats.dimensions(slide.frameFormat||S.frameFormat)[1]*.3+'px';wrap.style.background=slide.bg;wrap.style.filter=FrameFinish.filter(S.finish,S.finishIntensity??100);
    for(const l of [...slide.layers].filter(l=>!l.hidden).sort((a,b)=>a.z-b.z)){
      let el;
      if(l.type==='img'){
        el=FrameCrop.imageElement(l,l.w*.3,l.h*.3).box;el.style.left=l.x*.3+'px';el.style.top=l.y*.3+'px';
      }else{
        el=document.createElement('div');el.style.position='absolute';el.style.left=l.x*.3+'px';el.style.top=l.y*.3+'px';el.style.width=l.w*.3+'px';el.style.transform=`rotate(${l.rot||0}deg)`;
        if(l.type==='text'){el.textContent=l.text;Object.assign(el.style,{fontSize:l.size*.3+'px',fontFamily:ff(l.font),fontWeight:String(l.weight),color:l.color,lineHeight:'.9',whiteSpace:'pre-wrap'})}
        else{Object.assign(el.style,{height:l.h*.3+'px',background:l.color,borderRadius:l.kind==='circle'?'50%':'0'});if(l.frameCut)el.style.clipPath=FrameCuts.css(l.frameCut)}
      }
      el.style.zIndex=l.z;wrap.append(el);
    }
    return wrap;
  }
  function choose(index){selected=index;dialog.querySelectorAll('.albumProposal').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));$('#applyAlbumProposal').disabled=index===0}
  compareButton.onclick=()=>{
    if(blocked()||!S.photos.length)return;returnFocus=compareButton;
    const original=S,baseline=FrameProjectState.snapshot(S);
    proposals=[{name:'A · Tu álbum actual',description:'La composición que ya tienes, con todos tus ajustes.',state:baseline}];
    try{
      for(const [direction,d] of Object.entries(FrameNarrative.directions)){
        S={...original,...FrameProjectState.snapshot(original),frameNarrative:direction,history:[],future:[]};
        window.FRAME_generateStory();FramePhotoLocation.decorate(S.slides,S.frameLocation,FrameTemplateEngine.captionInk);
        proposals.push({name:String.fromCharCode(65+proposals.length)+' · '+d.name,description:d.description,state:FrameProjectState.snapshot(S)});
      }
    }finally{S=original}
    const grid=$('#albumProposals');grid.replaceChildren();
    proposals.forEach((p,index)=>{
      const button=document.createElement('button');button.type='button';button.className='albumProposal';button.setAttribute('aria-label',p.name);button.onclick=()=>choose(index);
      const title=document.createElement('strong');title.textContent=p.name;
      const strip=document.createElement('div');strip.className='proposalStrip';p.state.slides.forEach(sl=>strip.append(thumbnail(sl)));
      const description=document.createElement('p');description.textContent=p.description;
      const count=document.createElement('small');count.textContent=p.state.slides.length+' páginas · '+S.photos.length+' fotos';button.append(title,strip,description,count);grid.append(button);
    });choose(0);dialog.showModal();$('#closeComparison').focus();
  };
  $('#closeComparison').onclick=$('#keepCurrentAlbum').onclick=()=>dialog.close();
  $('#applyAlbumProposal').onclick=()=>{if(selected===0||blocked())return;pushHistory();FrameProjectState.apply(S,proposals[selected].state);renderAll();dialog.close();toast('Propuesta conservada. Puedes deshacer el cambio.')};
  dialog.addEventListener('close',()=>{proposals=[];$('#albumProposals').replaceChildren();returnFocus?.focus()});

  async function original(photo){
    try{return (await FramePhotoStore.originals([photo]))[0]}
    catch{const response=await fetch(photo.url);if(!response.ok)throw Error('Original unavailable');return new File([await response.blob()],photo.name,{type:photo.sourceType||response.headers.get('Content-Type')||'image/jpeg'})}
  }
  async function persist(){
    try{
      for(const photo of S.photos){
        try{await FramePhotoStore.originals([photo])}catch{await FramePhotoStore.put([await original(photo)],[photo])}
      }
      S.storageReady=true;if(!saveProject({allowImport:true}))throw Error('Metadata unavailable');
      try{await FramePhotoStore.prune(S.photos.map(p=>p.id))}catch(error){console.warn('Original cleanup deferred',error)}
      sync();return true;
    }catch(error){S.storageReady=false;FrameLifecycle.emit('afterSave',S,false);sync();console.warn('Project persistence failed',error);return false}
  }
  $('#retrySaveBtn').onclick=()=>window.FRAME_projectTask(async()=>{toast(await persist()?'Proyecto guardado':'No se pudo guardar. Puedes guardar una copia .frame.')});
  async function backup(){
    return window.FRAME_projectTask(async()=>{
      try{const snapshot={...FrameProjectState.snapshot(S),photos:S.photos.map(p=>({...p}))},files=[];for(const photo of snapshot.photos)files.push(await original(photo));const copy=FrameProjectFile.create(snapshot,files);downloadExport(copy,copy.name);toast('Copia del proyecto preparada')}
      catch(error){console.warn('Project backup failed',error);toast('No pude preparar la copia. Comprueba el tamaño y vuelve a intentar.')}
    });
  }
  $('#backupProjectBtn').onclick=$('#backupNoticeBtn').onclick=backup;
  const picker=document.createElement('input');picker.id='projectFileInput';picker.type='file';picker.accept='.frame';picker.hidden=true;document.body.append(picker);
  const homeOpen=document.createElement('button');homeOpen.id='homeOpenProjectBtn';homeOpen.className='choice';homeOpen.textContent='Abrir copia de proyecto';$('#resumeBtn').parentElement.append(homeOpen);
  $('#openProjectBtn').onclick=homeOpen.onclick=()=>{if(!blocked()){picker.value='';picker.click()}};
  picker.onchange=()=>{const file=picker.files[0];picker.value='';if(!file)return;void window.FRAME_projectTask(async()=>{
    const urls=[];let previous=null;
    try{
      const {project,files}=await FrameProjectFile.read(file);
      if(S.photos.length&&!confirm('¿Abrir esta copia? Reemplazará el álbum actual.'))return;
      const restored=new Map(project.photos.map((photo,i)=>{const url=URL.createObjectURL(files[i]);urls.push(url);return [photo.id,{...photo,id:uid(),url}]}));
      project.photos=project.photos.map(p=>restored.get(p.id));
      project.slides.forEach(sl=>{if(sl.storySpan)sl.storySpan.photoId=restored.get(sl.storySpan.photoId)?.id;sl.layers.forEach(l=>{if(l.type==='img')l.photo=restored.get(l.photo.id)})});
      project.heroPhotoId=restored.get(project.heroPhotoId)?.id||null;project.frameInactivePhotoIds=(project.frameInactivePhotoIds||[]).map(id=>restored.get(id)?.id).filter(Boolean);
      previous=S;S={...project,storageReady:false,history:[],future:[],selected:null,selectedType:null};
      $('#uploadScreen').classList.remove('on');studio.classList.add('on');$('#newBtn').style.display='block';renderAll();
      const saved=await persist();previous.photos.forEach(p=>URL.revokeObjectURL(p.url));
      toast(saved?'Copia abierta y guardada':'Copia abierta. Guarda una copia antes de cerrar.');
    }catch(error){if(previous){S=previous;studio.classList.toggle('on',!!S.photos.length);$('#uploadScreen').classList.toggle('on',!S.photos.length);renderAll()}urls.forEach(url=>URL.revokeObjectURL(url));console.warn('Project restore failed',error);toast('No pude abrir esa copia. Tu álbum se conserva.')}
  })};
  FrameLifecycle.on('afterRender',sync);FrameLifecycle.on('afterSave',sync);
  document.addEventListener('frame:import-phase',sync);
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-project-busy']});
  const style=document.createElement('style');style.textContent=`
    .quickbar{grid-template-columns:.8fr 1.25fr .85fr;padding-bottom:8px}.quickbar button{padding:0 8px}.navBtns{gap:5px}#projectStatus{display:block;margin:6px 0 0;color:#aebaaa;font-size:10px}#projectStatus[data-saved=false]{color:#eec995}#projectStatus[hidden]{display:none}
    .templateBar{padding-bottom:8px}.albumTools{margin:0 16px 8px;border-bottom:1px solid #292929;color:#c1bfb6;font-size:12px}.albumTools>summary{min-height:40px;display:flex;align-items:center;cursor:pointer;list-style:none}.albumTools>summary:after{content:'+';margin-left:auto}.albumTools[open]>summary:after{content:'-'}.albumToolsBody{padding:0 0 15px}.albumToolsBody .collectionNote{padding:8px 0}.narrativeControls label{display:block;margin:10px 0 6px}.narrativeControls select{width:100%;min-height:44px;border:1px solid #373738;border-radius:10px;background:#19191b;padding:0 10px}.narrativeControls p,.projectActions small{font-size:11px;line-height:1.5;color:#aaa}.albumActions,.projectActions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.albumActions .tool,.albumActions .pill,.projectActions button,.storageActions button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;height:auto;gap:6px;padding:0 12px;border:1px solid #373738;border-radius:10px;font-size:11px;color:#eee;background:#19191b}.projectActions p,.projectActions small{width:100%;margin:0}.storageActions{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.dock{display:none}.filmstrip{bottom:calc(14px + env(safe-area-inset-bottom))}.pager{bottom:calc(104px + env(safe-area-inset-bottom))}.editHint,.contextBar{bottom:calc(115px + env(safe-area-inset-bottom))}.bottomSpace{height:125px}.journeyEditorHint{display:none}#analysisNotice{margin:0 16px 8px;font-size:10px}.toast{top:auto;bottom:calc(156px + env(safe-area-inset-bottom));white-space:normal;max-width:90vw;text-align:center}.toast.on{transform:translateX(-50%) translateY(0)}
    #albumCompare{position:fixed;inset:0;margin:auto;width:calc(100% - 24px);max-width:800px;max-height:calc(100dvh - 24px);padding:20px;background:#151517;color:#efeee8;border:1px solid #41413e;border-radius:20px;overflow:auto}#albumCompare::backdrop{background:#050505ce;backdrop-filter:blur(8px)}.compareHeading{display:flex;justify-content:space-between;gap:10px;align-items:center}.compareHeading small{font-size:9px;letter-spacing:.15em;color:#aaa}.compareHeading h2{font:normal 30px Georgia,serif;margin:8px 0}.compareHeading button,.compareFooter button{min-height:44px;padding:0 12px;background:#27272a;border:1px solid #444;border-radius:10px}.compareIntro{font-size:12px;line-height:1.5;color:#aaa}#albumProposals{display:grid;grid-template-columns:1fr 1fr;gap:12px}.albumProposal{min-width:0;padding:12px;text-align:left;border:1px solid #3b3b3e;border-radius:12px;background:#202023}.albumProposal[aria-pressed=true]{outline:2px solid #e9e5d6;border-color:#e9e5d6}.albumProposal strong{display:block;font-size:13px}.albumProposal p{font-size:11px;line-height:1.5;color:#bbb}.albumProposal small{font-size:10px;color:#b2b2ac}.proposalStrip{display:flex;gap:6px;overflow:auto;margin:12px 0}.proposalPage{position:relative;flex:0 0 102px;width:102px;height:127.5px;overflow:hidden}.compareFooter{position:sticky;bottom:-20px;display:flex;gap:8px;background:#151517;padding:15px 0;margin-top:10px}.compareFooter button{flex:1;font-size:12px}#applyAlbumProposal{background:#eae8dd;color:#111}#applyAlbumProposal:disabled{opacity:.45}
    @media(max-width:350px){#albumProposals{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){#albumCompare::backdrop{backdrop-filter:none}}
  `;document.head.append(style);sync();
})();

;
/* Direct mobile actions. Each model change is one undoable transaction. */
(()=>{
  const blocked=()=>exportBusy||window.framePhotoImport?.active||document.documentElement.dataset.projectBusy==='true';
  const fixed=sl=>sl.frameLocked||sl.layers.some(l=>l.type==='img'&&l.locked);
  const formats=document.createElement('label');formats.className='formatControl';formats.innerHTML='Formato<select id="frameFormat" aria-label="Formato del carrusel"></select>';
  FrameFormats.options.forEach(f=>formats.querySelector('select').append(new Option(f.name,f.id)));
  document.querySelector('.templateBar').prepend(formats);$('#templateFamily').previousElementSibling.textContent='Template';
  const scope=document.createElement('select');scope.id='variationScope';scope.setAttribute('aria-label','Cambiar composición de');scope.append(new Option('Carrusel','all'),new Option('Esta página','page'));
  $('#fastNewDesign').before(scope);document.querySelector('.albumActions').append($('#compareAlbumBtn'));
  window.FRAME_setFormat=(id,generate=true)=>{
    id=FrameFormats.get(id).id;if(id===(S.frameFormat||'4:5'))return;
    FramePhotoLocation.strip(S.slides);
    S.slides.forEach(sl=>FrameFormats.fitPage(sl,id));S.frameFormat=id;S.frameLastDesign=null;
    if(generate){
      const family=S.frameTemplateFamily,edited=new Map(S.slides.filter(sl=>sl.layers.some(l=>l.userTouched&&!l.frameCaption&&!l.frameLocation||l.type==='text'&&!l.frameCaption&&!l.frameLocation)).map(sl=>[sl.id,sl.frameLocked]));
      S.slides.filter(sl=>edited.has(sl.id)).forEach(sl=>sl.frameLocked=true);S.frameTemplateFamily=family||S.frameArtDirection;
      try{window.FRAME_generateStory()}finally{S.frameTemplateFamily=family;S.slides.filter(sl=>edited.has(sl.id)).forEach(sl=>{const lock=edited.get(sl.id);if(lock===undefined)delete sl.frameLocked;else sl.frameLocked=lock})}
    }
  };
  $('#frameFormat').onchange=e=>{if(blocked())return;pushHistory();window.FRAME_setFormat(e.target.value);renderAll();toast('Composición adaptada · Puedes deshacer')};
  scope.onchange=()=>{S.frameVariationScope=scope.value;sync();saveProject()};
  function group(index){const sl=S.slides[index];return sl?.storySpan?S.slides.filter(s=>s.storySpan?.photoId===sl.storySpan.photoId):sl?[sl]:[]}
  window.FRAME_rebuildStory=()=>{
    if(window.framePhotoImport?.active||exportBusy||!S.photos.length)return false;
    if(S.frameVariationScope!=='page'){if(S.slides.every(fixed)){toast('Libera una página o foto para variar');return false}pushHistory();window.FRAME_generateStory();renderAll();return true}
    const pages=group(S.currentSlide);if(!pages.length||pages.some(fixed)){toast('Libera esta página o foto para variar');return false}
    const ids=new Set(pages.flatMap(sl=>sl.layers.filter(l=>l.type==='img').map(l=>l.photo.id))),photos=S.photos.filter(p=>ids.has(p.id)),first=S.slides.indexOf(pages[0]);
    if(!photos.length){toast('Añade una foto a esta página antes de variar');return false}
    const result=FrameTemplateEngine.generate({catalog:FRAME_TEMPLATE_CATALOG,photos,familyId:S.frameTemplateFamily||pages[0].frameFamily,format:S.frameFormat,brief:{...S.frameBrief,purpose:'showcase'},previous:{signature:FrameTemplateEngine.signature(pages),visualSignature:FrameTemplateEngine.visualSignature(pages),layouts:pages.map(sl=>sl.frameLayout),recentGeometry:pages.map(FrameTemplateEngine.geometry)},seed:Date.now()>>>0,backgroundMode:S.frameBackground,backgroundColor:S.frameBackgroundColor,frameTreatment:S.frameTreatment});
    if(pages[0].frameBackgroundOverride)result.slides.forEach(sl=>{sl.frameBackgroundOverride=clone(pages[0].frameBackgroundOverride);FramePhotoColors.paint(sl,FramePhotoColors.resolve(sl.frameBackgroundOverride.mode,FramePhotoColors.pagePhotos(sl),sl.frameBackgroundOverride.color))});
    // User notes travel with this page; location has a separate global reservation.
    result.slides.forEach(sl=>{const settings=pages[0].frameDesignOverride||S.frameDesign;if(pages[0].frameDesignOverride)sl.frameDesignOverride=clone(settings);FrameDesign.apply(sl,settings)});
    const notes=pages.flatMap(sl=>sl.layers.filter(l=>l.type==='text'&&!l.frameLocation));if(notes.length)result.slides[0].layers.push(...clone(notes));
    pushHistory();S.slides.splice(first,pages.length,...result.slides);S.currentSlide=first;S.selected=S.selectedType=null;renderAll();toast('Esta página tiene otra composición');return true;
  };
  $('#remixSlideBtn').onclick=()=>{S.frameVariationScope='page';window.FRAME_rebuildStory()};

  const nav=document.createElement('nav');nav.className='pageNavigation';nav.setAttribute('aria-label','Navegación de páginas');nav.innerHTML='<button id="pageBack" aria-label="Página anterior">‹</button><select id="pageJump" aria-label="Ir a página"></select><button id="pageForward" aria-label="Página siguiente">›</button><button id="pageOrder">Ordenar</button>';document.body.append(nav);
  $('#pageBack').onclick=()=>goToSlide(S.currentSlide-1);$('#pageForward').onclick=()=>goToSlide(S.currentSlide+1);$('#pageJump').onchange=e=>goToSlide(+e.target.value);
  function moveTo(index,to){
    if(blocked())return;const moving=group(index),target=group(to);if(!moving.length||!target.length||moving.includes(target[0]))return;
    pushHistory();const left=to<index,remaining=S.slides.filter(sl=>!moving.includes(sl)),at=remaining.indexOf(left?target[0]:target.at(-1))+(left?0:1);remaining.splice(at,0,...moving);S.slides=remaining;S.currentSlide=at;S.selected=S.selectedType=null;renderAll();
  }
  window.FRAME_movePageTo=moveTo;
  $('#prevSlideBtn').onclick=()=>moveTo(S.currentSlide,S.currentSlide-1);$('#nextSlideBtn').onclick=()=>{const g=group(S.currentSlide);moveTo(S.currentSlide,S.slides.indexOf(g.at(-1))+1)};
  const order=document.createElement('dialog');order.id='pageOrderDialog';order.innerHTML='<header><b>Orden de páginas</b><button id="closePageOrder">Listo</button></header><p>Las panorámicas se mueven juntas.</p><div id="pageOrderRows"></div>';document.body.append(order);
  function orderRows(){
    const rows=$('#pageOrderRows');rows.replaceChildren();let last=null;
    S.slides.forEach((sl,i)=>{if(sl.storySpan&&last===sl.storySpan.photoId)return;last=sl.storySpan?.photoId;const pages=group(i),row=document.createElement('div');row.className='orderRow';const label=document.createElement('button');label.textContent=pages.length>1?'Páginas '+(i+1)+'–'+(i+pages.length):'Página '+(i+1);label.setAttribute('aria-current',String(i===S.currentSlide));label.onclick=()=>{goToSlide(i);order.close()};
      const prev=document.createElement('button'),next=document.createElement('button');prev.textContent='↑';next.textContent='↓';prev.setAttribute('aria-label','Subir página '+(i+1));next.setAttribute('aria-label','Bajar página '+(i+1));prev.disabled=i===0||blocked();next.disabled=i+pages.length===S.slides.length||blocked();prev.onclick=()=>{moveTo(i,i-1);orderRows()};next.onclick=()=>{moveTo(i,i+pages.length);orderRows()};row.append(label,prev,next);rows.append(row)});
  }
  $('#pageOrder').onclick=()=>{orderRows();order.showModal()};$('#closePageOrder').onclick=()=>order.close();order.addEventListener('close',()=>$('#pageOrder').focus({preventScroll:true}));

  const replacement=document.createElement('dialog');replacement.id='photoReplacement';replacement.setAttribute('aria-labelledby','replacementTitle');replacement.innerHTML='<header><b id="replacementTitle">Reemplazar foto</b><button id="cancelReplacement">Cancelar</button></header><p id="replacementStatus" role="status"></p><p>El marco y el diseño se conservan. Podrás ajustar el nuevo encuadre.</p><button id="replaceFromDevice">Elegir una foto del celular</button><p>O usa una foto del proyecto</p><div id="replacementPhotos"></div>';document.body.append(replacement);
  const picker=document.createElement('input');picker.id='replacePhotoInput';picker.type='file';picker.accept='image/*';picker.hidden=true;document.body.append(picker);let target=null,returnFocus=null;
  function selectedTarget(){const layer=currentLayer();return layer?.type==='img'?{project:S,layer,slide:selectedSlide()}:null}
  function commit(photo,t=target||selectedTarget()){
    if(!t||t.project!==S||!S.slides.includes(t.slide)||!t.slide.layers.includes(t.layer))return false;
    const l=t.layer;if(l.photo.id===photo.id)return false;
    if(l.storySpan&&!FrameTemplateEngine.canSpread(photo,l.storySpanCount,...imgSize())){toast('Esta panorámica necesita una foto horizontal sin rostros en las uniones');return false}
    const c=FrameTemplateEngine.crop(photo,l.w,l.h),fit=l.fit==='contain'||photo.faceAnalysisStatus==='unavailable'||!c.safe?'contain':'cover';
    pushHistory();if(!S.photos.some(p=>p.id===photo.id)){S.photos.push(photo);S.storageReady=false}const oldId=l.photo.id,targets=l.storySpan?S.slides.flatMap(sl=>sl.layers).filter(x=>x.storySpan&&x.photo.id===oldId):[l];
    targets.forEach(x=>{Object.assign(x,{photo,fit,zoom:1,offX:fit==='cover'?c.offX:0,offY:fit==='cover'?c.offY:0,userTouched:true});if(photo.faceAnalysisStatus==='unavailable'||photo.faceCount||photo.faceUnion)delete x.frameCut});
    if(l.storySpan)S.slides.filter(sl=>sl.storySpan?.photoId===oldId).forEach(sl=>sl.storySpan.photoId=photo.id);
    S.frameInactivePhotoIds=(S.frameInactivePhotoIds||[]).filter(id=>id!==photo.id);if(!S.slides.some(sl=>sl.layers.some(x=>x.type==='img'&&x.photo.id===oldId)))S.frameInactivePhotoIds.push(oldId);
    if(t.slide.frameHero&&S.heroPhotoId===oldId)S.heroPhotoId=photo.id;
    S.selected=l.id;S.selectedType='img';replacement.close();renderAll();saveProject();toast('Foto reemplazada · Reencuadra si lo necesitas');return true;
  }
  window.FRAME_replacePhoto=photo=>{if(!blocked()&&photo)return commit(photo,selectedTarget())};
  window.FRAME_openReplacement=()=>{
    if(blocked()||!selectedTarget())return;target=selectedTarget();$('#replacementStatus').textContent='';returnFocus=document.activeElement;closeSheets();const grid=$('#replacementPhotos');grid.replaceChildren();
    S.photos.forEach(photo=>{const button=document.createElement('button'),im=document.createElement('img');im.src=photo.url;im.alt=photo.name;im.loading='lazy';button.setAttribute('aria-label','Usar '+photo.name);button.disabled=photo.id===target.layer.photo.id||(target.layer.storySpan&&!FrameTemplateEngine.canSpread(photo,target.layer.storySpanCount,...imgSize()));button.append(im);button.onclick=()=>commit(photo);grid.append(button)});replacement.showModal();
  };
  $('#cancelReplacement').onclick=()=>replacement.close();replacement.addEventListener('close',()=>{target=null;$('#replacementPhotos').replaceChildren();returnFocus?.isConnected&&returnFocus.focus({preventScroll:true})});
  $('#replaceFromDevice').onclick=()=>{if(blocked())return;picker.value='';picker.click()};
  picker.onchange=()=>{const file=picker.files[0],t=target;picker.value='';if(!file||!t)return;void window.FRAME_projectTask(async()=>{
    let photos=[],committed=false;const loading=$('#loading');
    try{loading.classList.add('on');$('#replaceFromDevice').disabled=true;$('#replacementPhotos').querySelectorAll('button').forEach(b=>b.disabled=true);photos=await FramePhotoAnalysis.analyzePhotos([file],message=>{loading.querySelector('b').textContent=message;$('#replacementStatus').textContent=message},S.frameBrief);const photo=photos[0];
      if(t.project!==S||target!==t||!replacement.open)return;
      // Keep originals available for undo. Never overwrite or revoke the prior photo.
      committed=commit(photo,t);if(!committed)return;S.storageReady=false;
      try{await FramePhotoStore.put([file],[photo]);S.storageReady=true;if(!saveProject())throw Error('Metadata unavailable')}
      catch(error){S.storageReady=false;console.warn('Replacement storage failed',error);toast('Foto lista. Guarda una copia del proyecto antes de cerrar.')}
      renderAll();
    }catch(error){console.warn('Replacement failed',error);toast('No pude abrir esa foto. El carrusel se conserva.')}
    finally{if(!committed)photos.forEach(p=>URL.revokeObjectURL(p.url));loading.classList.remove('on');$('#replaceFromDevice').disabled=false;if(replacement.open&&target===t)$('#replacementPhotos').querySelectorAll('button').forEach((b,i)=>{const p=S.photos[i];b.disabled=p.id===t.layer.photo.id||(t.layer.storySpan&&!FrameTemplateEngine.canSpread(p,t.layer.storySpanCount,...imgSize()))})}
  })};
  const pin=document.createElement('button');pin.id='pePinPhoto';pin.className='peHero';pin.textContent='Fijar foto en esta composición';$('#peHero').before(pin);
  pin.onclick=()=>{const l=currentLayer();if(!l||blocked())return;$('#peDone').click();l.locked=!l.locked;renderAll();toast(l.locked?'Foto fijada para Otra opción':'Foto liberada')};
  document.addEventListener('click',e=>{if(e.target.id==='uxEdit')pin.textContent=currentLayer()?.locked?'Liberar foto':'Fijar foto en esta composición'},{capture:true});
  function sync(){
    const count=S.slides.length,[W,H]=imgSize();document.documentElement.style.setProperty('--film-height',Math.min(92,64*H/W)+'px');
    $('#frameFormat').value=S.frameFormat||'4:5';$('#frameFormat').disabled=blocked()||!count;scope.value=S.frameVariationScope||'all';scope.disabled=blocked()||!count;
    $('#pageJump').replaceChildren(...S.slides.map((_,i)=>new Option((i+1)+' / '+count,String(i))));$('#pageJump').value=String(S.currentSlide);$('#pageBack').disabled=blocked()||!S.currentSlide;$('#pageForward').disabled=blocked()||S.currentSlide>=count-1;$('#pageOrder').disabled=blocked()||count<2;nav.hidden=!count;
    $('#fastNewDesign').textContent=S.frameVariationScope==='page'?'✦ Variar página':'✦ Otra opción';$('#pageJump').disabled=blocked();
  }
  FrameLifecycle.on('afterRender',sync);document.addEventListener('frame:page-change',sync);new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-project-busy']});
  const css=document.createElement('style');css.textContent=`
    .pageControls .badge,.pageControls .pagePin{z-index:auto}.studioTop{padding-top:6px}.studioTop h2{display:none}.studioTop .subline{margin-top:4px}.formatControl{display:flex;align-items:center;gap:8px;width:100%;color:#aaa}.formatControl select{flex:1}.quickbar{grid-template-columns:.7fr 1fr 1.3fr}.quickbar #variationScope{grid-column:2;grid-row:1;min-width:0;min-height:44px;background:#19191b;border:1px solid #373738;border-radius:12px;color:#eee;padding:0 12px;font-size:12px}.quickbar #compareAlbumBtn{grid-column:3;grid-row:1}.quickbar #fastNewDesign{grid-column:3;grid-row:1}.quickbar #fastAdd{grid-column:1;grid-row:1}
    .filmstrip{height:var(--film-height,80px);align-items:center;padding-top:3px;padding-bottom:3px;background:#0b0b0eee}.filmstrip .thumb{max-height:92px}.pageNavigation{position:fixed;left:12px;right:12px;bottom:calc(var(--film-height,80px) + 22px + env(safe-area-inset-bottom));z-index:64;display:flex;justify-content:center;gap:6px;padding:4px;background:#121214ed;border:1px solid #343437;border-radius:14px}.pageNavigation[hidden]{display:none}.pageNavigation button,.pageNavigation select{min-height:44px;border-radius:10px;background:#232326;color:#eee;padding:0 12px;font-size:12px;border:0}.pageNavigation select{flex:1;max-width:140px}.pageNavigation button:disabled{opacity:.35}.pager,.contextBar{display:none!important}.editHint{bottom:calc(var(--film-height,80px) + 84px + env(safe-area-inset-bottom));max-width:calc(100% - 20px);white-space:nowrap}.editHint button{padding:0 10px;font-size:11px}.editHint button[hidden]{display:none}.bottomSpace{height:200px}.toast{bottom:calc(var(--film-height,80px) + 145px + env(safe-area-inset-bottom))}body.sheetOpen .pageNavigation{pointer-events:none;opacity:.18}
    #photoReplacement,#pageOrderDialog{width:calc(100% - 24px);max-width:520px;max-height:calc(100dvh - 32px);box-sizing:border-box;overflow:auto;background:#151517;color:#eee;border:1px solid #444;border-radius:18px;padding:16px}#photoReplacement::backdrop,#pageOrderDialog::backdrop{background:#000b}#photoReplacement header,#pageOrderDialog header{display:flex;align-items:center;justify-content:space-between;gap:8px}#photoReplacement p,#pageOrderDialog p{font-size:12px;line-height:1.5;color:#aaa}#photoReplacement button,#pageOrderDialog button{min-height:44px;border:1px solid #414144;border-radius:10px;padding:0 12px;background:#252528;color:#eee;font-size:12px}#replaceFromDevice{width:100%;background:#eee!important;color:#111!important}#replacementPhotos{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}#replacementPhotos button{padding:0;overflow:hidden;aspect-ratio:1}#replacementPhotos img{width:100%;height:100%;object-fit:cover}#replacementPhotos button:disabled{opacity:.35}.orderRow{display:flex;gap:8px;margin:8px 0}.orderRow button:first-child{flex:1;text-align:left}.orderRow button[aria-current=true]{border-color:#eee!important}.orderRow button:disabled{opacity:.35}#pePinPhoto{margin-bottom:8px}
    @media(max-width:360px){.nav{padding-left:10px;padding-right:10px}.nav .chipBtn{padding:0 9px}.logo{font-size:15px}.quickbar{gap:5px}.quickbar button{font-size:10px}.editHint button{padding:0 8px}}
  `;document.head.append(css);sync();
})();

;
/* A focused mobile workspace. Native dialogs own focus; model changes own undo. */
(()=>{
  const studio=$('#studioScreen'),wrap=$('#canvasWrap'),bar=document.querySelector('.templateBar'),quick=document.querySelector('.quickbar');
  const blocked=()=>exportBusy||window.framePhotoImport?.active||document.documentElement.dataset.projectBusy==='true';
  const dialog=document.createElement('dialog');dialog.id='premiumDesign';dialog.setAttribute('aria-labelledby','premiumDesignTitle');
  dialog.innerHTML='<header><div><small>DISEÑO DEL CARRUSEL</small><h2 id="premiumDesignTitle">Tu estilo, al detalle.</h2></div><button id="closePremiumDesign">Listo</button></header><div id="premiumDesignBody"></div>';
  document.body.append(dialog);const body=$('#premiumDesignBody');body.append(bar);
  const design=document.createElement('section');design.className='premiumSettings';design.innerHTML='<h3>Espacio y borde</h3><label>Aplicar a<select id="premiumDesignScope"><option value="page">Esta página</option><option value="all">Todo el carrusel</option></select></label><label>Espaciado<select id="premiumSpacing"><option value="compact">Compacto</option><option value="balanced">Equilibrado</option><option value="airy">Amplio</option></select></label><label>Borde de las fotos<select id="premiumBorder"><option value="collection">De la colección</option><option value="none">Sin borde</option><option value="fine">Línea fina</option><option value="bold">Línea marcada</option></select></label><p id="premiumDesignNote">Conserva tus fotos y encuadres. Puedes deshacer cada ajuste.</p>';
  body.append(design);
  const variant=document.createElement('label');variant.className='premiumVariationScope';variant.textContent='Otra composición para';variant.append($('#variationScope'));design.append(variant);
  const explore=document.createElement('button');explore.id='premiumExploreStyles';explore.type='button';explore.textContent='Explorar otros estilos';explore.style.cssText='width:100%;min-height:44px;margin:10px 0;background:#e9ddcc;color:#171717;border-radius:10px';design.append(explore);
  explore.onclick=()=>{if(blocked()||!S.slides.length)return;if(S.slides.every(sl=>sl.frameLocked||sl.layers.some(l=>l.type==='img'&&l.locked))){toast('Libera una página o foto para explorar');return}pushHistory();S.frameTemplateFamily='';S.frameVariationScope='all';window.FRAME_generateStory();renderAll();dialog.close();toast('Nueva dirección visual · Puedes deshacer')};
  body.append($('#albumTools'));const analysis=$('#analysisNotice');if(analysis)body.append(analysis);body.append($('#journeyEditorHint')||document.querySelector('.journeyEditorHint')||document.createElement('span'));
  const button=document.createElement('button');button.id='premiumDesignBtn';button.textContent='Diseño';button.setAttribute('aria-haspopup','dialog');
  const previewButton=document.createElement('button');previewButton.id='premiumPreviewBtn';previewButton.textContent='Vista previa';previewButton.setAttribute('aria-haspopup','dialog');
  const browse=$('#browseCollections');browse.textContent='Plantillas';quick.prepend(button);button.after(browse);quick.append(previewButton);
  let designFocus=null;button.onclick=()=>{if(blocked())return;designFocus=button;sync();dialog.showModal()};$('#closePremiumDesign').onclick=()=>dialog.close();dialog.addEventListener('close',()=>designFocus?.focus({preventScroll:true}));
  function settings(){return $('#premiumDesignScope').value==='all'?S.frameDesign||{}:selectedSlide()?.frameDesignOverride||S.frameDesign||{}}
  $('#premiumDesignScope').onchange=sync;
  function applySetting(key,value){
    if(blocked()||!S.slides.length)return;const all=$('#premiumDesignScope').value==='all',pages=all?S.slides.filter(sl=>!sl.storySpan):[selectedSlide()].filter(sl=>sl&&!sl.storySpan);if(!pages.length)return;
    pushHistory();const setting={spacing:'balanced',border:'collection',...settings(),[key]:value};
    if(all){S.frameDesign=setting;pages.forEach(sl=>delete sl.frameDesignOverride)}else pages[0].frameDesignOverride=setting;
    pages.forEach(sl=>FrameDesign.apply(sl,setting));renderAll();toast(all?'Diseño aplicado al carrusel':'Diseño aplicado a esta página');
  }
  $('#premiumSpacing').onchange=e=>applySetting('spacing',e.target.value);$('#premiumBorder').onchange=e=>applySetting('border',e.target.value);
  // The canvas gets all remaining viewport height; chrome no longer dictates tiny pages.
  const viewport=document.createElement('div');viewport.id='premiumViewport';wrap.before(viewport);viewport.append(wrap);
  const context=document.createElement('div');context.id='premiumContext';context.innerHTML='<p id="premiumTouchHint">Toca una foto para cambiarla o encuadrarla.</p>';viewport.after(context);context.append(document.querySelector('.editHint'));
  studio.append(document.querySelector('.pageNavigation'));studio.append($('#filmstrip'));
  const edit=document.querySelector('.editHint'),heading=document.createElement('div');heading.className='premiumPhotoHeading';heading.innerHTML='<span id="premiumSelectionTitle">Foto seleccionada</span><button id="premiumSelectionDone" aria-label="Cerrar acciones de la foto">Listo</button>';edit.prepend(heading);
  const actions=document.createElement('div');actions.className='premiumPhotoActions';for(const id of ['uxReplace','uxEdit','uxMove','uxDelete'])actions.append($('#'+id));edit.append(actions);
  const swap=document.createElement('button');swap.id='premiumSwap';swap.textContent='Intercambiar';const pin=document.createElement('button');pin.id='premiumPinPhoto';pin.textContent='Fijar';actions.append(swap,pin);
  $('#uxReplace').textContent='Cambiar';$('#premiumSelectionDone').onclick=()=>{S.selected=S.selectedType=null;edit.classList.remove('on');renderStage();sync()};
  pin.onclick=()=>{const l=currentLayer();if(blocked()||l?.type!=='img')return;pushHistory();l.locked=!l.locked;renderAll();toast(l.locked?'Foto fijada en esta composición':'Foto liberada')};
  const swapDialog=document.createElement('dialog');swapDialog.id='premiumSwapDialog';swapDialog.setAttribute('aria-labelledby','premiumSwapTitle');swapDialog.innerHTML='<header><b id="premiumSwapTitle">Intercambiar posiciones</b><button id="closePremiumSwap">Cancelar</button></header><p>Elige la otra foto de esta página. Los marcos se conservan.</p><div id="premiumSwapPhotos"></div>';document.body.append(swapDialog);
  let swapTarget=null;
  swap.onclick=()=>{
    const l=currentLayer(),sl=selectedSlide();if(blocked()||!l||sl.storySpan)return;swapTarget={project:S,sl,layer:l};const grid=$('#premiumSwapPhotos');grid.replaceChildren();
    sl.layers.filter(x=>x.type==='img'&&x!==l&&!x.hidden&&!x.locked).forEach(other=>{const b=document.createElement('button'),im=document.createElement('img');im.src=other.photo.url;im.alt=other.photo.name;b.setAttribute('aria-label','Intercambiar con '+other.photo.name);b.append(im);b.onclick=()=>{
      if(blocked()||swapTarget?.project!==S||selectedSlide()!==sl||!sl.layers.includes(l)||!sl.layers.includes(other)||l.locked||other.locked)return;
      pushHistory();[l.photo,other.photo]=[other.photo,l.photo];
      for(const x of [l,other]){const c=FrameTemplateEngine.crop(x.photo,x.w,x.h);Object.assign(x,{zoom:1,offX:c.offX,offY:c.offY,fit:x.photo.faceAnalysisStatus==='unavailable'||!c.safe?'contain':'cover',userTouched:true});if(x.photo.faceAnalysisStatus==='unavailable'||x.photo.faceCount||x.photo.faceUnion)delete x.frameCut}
      swapDialog.close();renderAll();toast('Posiciones intercambiadas');
    };grid.append(b)});swapDialog.showModal();
  };
  $('#closePremiumSwap').onclick=()=>swapDialog.close();swapDialog.addEventListener('close',()=>{swapTarget=null;$('#premiumSwapPhotos').replaceChildren();swap.focus({preventScroll:true})});
  const preview=document.createElement('dialog');preview.id='premiumPreview';preview.setAttribute('aria-labelledby','premiumPreviewTitle');preview.innerHTML='<header><b id="premiumPreviewTitle">Vista previa</b><button id="closePremiumPreview">Cerrar</button></header><div id="premiumPreviewPages"></div><p id="premiumPreviewCount">Desliza para recorrer tu carrusel</p>';document.body.append(preview);
  previewButton.onclick=()=>{if(blocked())return;const pages=$('#premiumPreviewPages');pages.replaceChildren();const [W,H]=imgSize(),pw=Math.min(innerWidth-32,600,(innerHeight-126)*W/H),original=framePreviewWidth();
    $$('#stage .slide').forEach(sl=>{const item=document.createElement('div');item.className='premiumPreviewPage';item.style.width=pw+'px';item.style.height=pw*H/W+'px';const clone=sl.cloneNode(true);clone.style.transform='scale('+pw/original+')';clone.style.transformOrigin='top left';clone.querySelectorAll('[tabindex]').forEach(el=>el.removeAttribute('tabindex'));clone.querySelectorAll('[role=button]').forEach(el=>el.removeAttribute('role'));clone.querySelectorAll('.sel').forEach(el=>el.classList.remove('sel'));item.append(clone);pages.append(item)});
    pages.style.paddingInline=Math.max(16,(innerWidth-pw)/2)+'px';preview.showModal();pages.scrollLeft=S.currentSlide*(pw+16);$('#premiumPreviewCount').textContent=(S.currentSlide+1)+' / '+S.slides.length+' · Desliza para recorrer';
  };
  $('#closePremiumPreview').onclick=()=>preview.close();preview.addEventListener('close',()=>{$('#premiumPreviewPages').replaceChildren();(innerWidth<700?$('#premiumMobilePreview'):previewButton).focus({preventScroll:true})});
  $('#premiumPreviewPages').onscroll=()=>{const pages=$('#premiumPreviewPages'),item=pages.firstElementChild;if(item)$('#premiumPreviewCount').textContent=(Math.round(pages.scrollLeft/(item.offsetWidth+16))+1)+' / '+S.slides.length+' · Desliza para recorrer'};
  let promptedLocation=null;
  function sync(){
    const active=studio.classList.contains('on')&&!!S.slides.length;document.body.classList.toggle('premiumStudio',active);const toastParent=active?context:document.body;if($('#toast').parentElement!==toastParent)toastParent.append($('#toast'));
    const sl=selectedSlide(),l=currentLayer(),isPhoto=l?.type==='img',setting=settings();
    $('#fastNewDesign').textContent=S.frameVariationScope==='page'?'Variar página':'Variar';
    $('#premiumSpacing').value=setting.spacing||'balanced';$('#premiumBorder').value=setting.border||'collection';
    const unavailable=blocked()||($('#premiumDesignScope').value==='page'&&!!sl?.storySpan);$('#premiumSpacing').disabled=$('#premiumBorder').disabled=unavailable;
    $('#premiumDesignNote').textContent=sl?.storySpan?'Las panorámicas conservan sus uniones. Estos ajustes se aplican a las demás páginas.':'Conserva tus fotos y encuadres. Puedes deshacer cada ajuste.';
    button.disabled=previewButton.disabled=blocked()||!S.slides.length;
    if(active&&S.frameLocation?.enabled&&!S.frameLocation.text&&!blocked()&&promptedLocation!==S.frameLocation){promptedLocation=S.frameLocation;designFocus=button;if(!dialog.open)dialog.showModal()}
    $('#premiumTouchHint').hidden=edit.classList.contains('on')||$('#toast').classList.contains('on');$('#premiumSelectionTitle').textContent=isPhoto?'Foto seleccionada':'Texto seleccionado';
    $('#uxDelete').hidden=isPhoto;swap.hidden=pin.hidden=!isPhoto;swap.disabled=blocked()||!sl||!!sl.storySpan||!!l?.locked||sl.layers.filter(x=>x.type==='img'&&!x.hidden&&!x.locked).length<2;
    pin.disabled=blocked();pin.textContent=l?.locked?'Liberar':'Fijar';pin.setAttribute('aria-pressed',String(!!l?.locked));
    $$('#stage .pageShell').forEach((el,i)=>el.dataset.active=String(i===S.currentSlide));
  }
  new MutationObserver(sync).observe($('#toast'),{attributes:true,attributeFilter:['class']});
  FrameLifecycle.on('afterRender',sync);document.addEventListener('frame:page-change',sync);new MutationObserver(sync).observe(edit,{attributes:true,attributeFilter:['class']});new MutationObserver(sync).observe(studio,{attributes:true,attributeFilter:['class']});new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-project-busy']});
  let resizeFrame;function resize(){cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{if(document.body.classList.contains('premiumStudio')){renderStage();sync()}})}
  window.addEventListener('resize',resize);if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(viewport);
  const css=document.createElement('style');css.textContent=`
    :root{--premium-line:#333337;--premium-muted:#a7a6ac;--premium-paper:#f0eee8}
    body.premiumStudio{overflow:hidden}.premiumStudio .app{height:100dvh;overflow:hidden}.premiumStudio #studioScreen.on{display:flex;flex-direction:column;height:calc(100dvh - 58px - env(safe-area-inset-top));overflow:hidden}.premiumStudio .studioTop{flex:none;height:32px;padding:0 16px;display:flex;align-items:center;gap:8px;border:0}.premiumStudio .subline{margin:0;flex:1;font-size:10px}.premiumStudio #projectStatus{position:static;margin:0;font-size:10px}.premiumStudio #modeLabel{max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.premiumStudio .quickbar{display:flex!important;gap:4px;flex:none;padding:4px 12px 8px;border:0!important}.premiumStudio .quickbar button{flex:1;min-width:0;min-height:44px;padding:0 6px;border:0;border-radius:10px;background:#1c1c20;color:#dedde1;font-size:11px;white-space:nowrap}.premiumStudio #fastNewDesign{background:var(--premium-paper);color:#18181a;font-weight:650}.premiumStudio #fastAdd{font-size:11px}.premiumStudio #premiumPreviewBtn{display:none}.premiumStudio #premiumDesignBtn{background:#25252a}.premiumStudio .bottomSpace,.premiumStudio .journeyEditorHint{display:none!important}
    #premiumViewport{flex:1;min-height:0;display:flex;align-items:center;overflow:hidden;padding:8px 0}.premiumStudio .canvasWrap{width:100%;padding:0;scroll-padding:0;touch-action:pan-x;overscroll-behavior-x:contain}.premiumStudio .stage{gap:12px}.premiumStudio .pageShell{scroll-snap-align:center;position:relative}.premiumStudio .slide{border-radius:1px;box-shadow:0 12px 36px #0005;max-width:none}.premiumStudio .pageControls,.premiumStudio .slideNo{display:none}.premiumStudio .pageShell[data-active=false]{opacity:.55;transition:opacity .18s}
    #premiumContext{flex:none;position:relative;min-height:70px;display:flex;align-items:center;justify-content:center;padding:4px 12px}.premiumStudio #premiumTouchHint{font-size:11px;color:#86858d;text-align:center;margin:0}.premiumStudio .editHint{position:static;transform:none;margin:0;width:100%;max-width:520px;padding:0;border:0;border-radius:0;background:transparent;backdrop-filter:none;flex-direction:column;gap:4px}.premiumPhotoHeading{display:flex;justify-content:space-between;align-items:center;height:25px;font-size:10px;color:var(--premium-muted);padding:0 4px}.premiumPhotoHeading button{background:transparent!important;color:#ddd!important;font-size:11px!important;min-height:25px!important;padding:0 8px!important}.premiumPhotoActions{display:flex;gap:6px}.premiumPhotoActions button{flex:1;min-width:0;min-height:44px!important;font-size:11px!important;padding:0 5px!important;border-radius:10px!important;background:#25252a!important;font-weight:500!important}.premiumPhotoActions [hidden]{display:none!important}.premiumStudio .pageNavigation{position:static;flex:none;z-index:auto;border:0;border-radius:0;padding:0 12px;background:transparent;margin:0;gap:4px}.premiumStudio .pageNavigation button,.premiumStudio .pageNavigation select{background:transparent;font-size:12px;color:#c8c7cc;min-height:44px;padding:0 10px}.premiumStudio .pageNavigation select{max-width:none;text-align:center}.premiumStudio .pageNavigation #pageBack,.premiumStudio .pageNavigation #pageForward{font-size:24px}.premiumStudio .filmstrip{position:static;flex:none;height:64px;min-height:64px;align-items:center;padding:5px 12px 8px;gap:8px;background:transparent;order:10;margin-bottom:env(safe-area-inset-bottom)}.premiumStudio .thumb{border-radius:2px;outline-offset:2px;max-height:none;opacity:.55}.premiumStudio .thumb.on{outline-width:1px;opacity:1}.premiumStudio .miniPage .miniPhoto{border-radius:0}
    .premiumStudio .toast{position:absolute;top:50%;bottom:auto;transform:translate(-50%,-50%);max-width:calc(100vw - 24px);white-space:normal;text-align:center;padding:7px 12px;background:#27272b;color:#f1f0eb;border:1px solid #3c3c42;border-radius:10px;font-size:10px;box-shadow:none}.premiumStudio .fastToastAction{display:none!important}.premiumStudio #storageNotice{flex:none;margin:0 12px 4px;padding:6px 10px;font-size:10px}.premiumStudio .nav{border-bottom:1px solid #ffffff08}.premiumStudio .nav .chipBtn{border:0;background:transparent;min-width:34px;padding:0 8px;font-size:18px}.premiumStudio .nav .persistentExport{background:var(--premium-paper);padding:0 13px;font-size:12px}.premiumStudio .navBtns{gap:2px}
    #premiumDesign,#premiumSwapDialog{width:calc(100% - 16px);max-width:560px;max-height:calc(100dvh - 24px - env(safe-area-inset-top));overflow:auto;background:#18181c;color:#eee;border:1px solid #3a3a40;border-radius:22px;padding:18px;margin:auto auto 8px}#premiumDesign::backdrop,#premiumSwapDialog::backdrop{background:#000a;backdrop-filter:blur(4px)}#premiumDesign header,#premiumSwapDialog header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px}#premiumDesign header small{font-size:9px;letter-spacing:.14em;color:#aaa}#premiumDesign h2{font:26px Georgia,serif;margin:8px 0 0}#premiumDesign button,#premiumSwapDialog button{min-height:44px;border-radius:11px;padding:0 12px;background:#29292e;color:#eee;border:1px solid #3e3e45;font-size:12px}#premiumDesign header button{background:var(--premium-paper);color:#171719;border:0}#premiumDesign .templateBar{display:grid;grid-template-columns:1fr;gap:8px;padding:0;margin:0;border:0}#premiumDesign .templateBar>label:not(.formatControl){display:none}#premiumDesign .formatControl{font-size:12px;color:#bbb;display:grid;grid-template-columns:100px 1fr}#premiumDesign select{font-size:16px!important;min-height:44px;width:100%;min-width:0;background:#222227;color:#eee;border:1px solid #414149;border-radius:10px;padding:0 10px}#premiumDesign .formatControl select{font-size:14px!important}#premiumDesign .premiumSettings{border-top:1px solid var(--premium-line);margin-top:16px;padding-top:4px}#premiumDesign h3{font-size:14px;margin:14px 0}#premiumDesign .premiumSettings label{display:grid;grid-template-columns:100px 1fr;align-items:center;gap:8px;margin:9px 0;font-size:12px;color:#bbb}#premiumDesign p{font-size:11px;line-height:1.5;color:#9b9ba3}#premiumDesign .albumTools{margin:16px 0 0;padding:14px 0 0;border-top:1px solid var(--premium-line)}#premiumDesign .albumTools summary{font-size:13px;min-height:44px}#premiumDesign .albumToolsBody{padding:0}#premiumDesign .collectionNote{font-size:12px}.premiumVariationScope select{font-size:14px!important}
    #premiumSwapPhotos{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}#premiumSwapPhotos button{padding:0;aspect-ratio:1;overflow:hidden}#premiumSwapPhotos img{width:100%;height:100%;object-fit:cover}#premiumSwapDialog p{color:#aaa;font-size:12px;line-height:1.5}
    #premiumPreview{position:fixed;inset:0;width:100%;height:100dvh;max-width:none;max-height:none;border:0;padding:0;margin:0;background:#0d0d10;color:#eee}#premiumPreview::backdrop{background:#0d0d10}#premiumPreview header{height:64px;padding:env(safe-area-inset-top) 16px 0;display:flex;align-items:center;justify-content:space-between;font-size:13px}#premiumPreview button{min-height:44px;padding:0 12px;color:#eee}#premiumPreviewPages{display:flex;align-items:center;gap:16px;overflow:auto;scroll-snap-type:x mandatory;height:calc(100dvh - 114px);scrollbar-width:none}.premiumPreviewPage{position:relative;flex:none;overflow:hidden;scroll-snap-align:center}.premiumPreviewPage .slide{border-radius:0;max-width:none}.premiumPreviewPage .slideNo{display:none}#premiumPreviewCount{font-size:11px;color:#999;text-align:center;margin:16px 0}
    @media(min-width:700px){.premiumStudio #studioScreen.on{max-width:960px;margin:auto}.premiumStudio #premiumPreviewBtn{display:block}.premiumStudio .quickbar{max-width:620px;width:100%;align-self:center}.premiumStudio #premiumContext{width:520px;align-self:center}.premiumStudio .pageNavigation,.premiumStudio .filmstrip{width:620px;align-self:center}.premiumStudio .nav{padding-inline:max(16px,calc((100vw - 960px)/2))}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
  `;document.head.append(css);
  // Preview remains one tap away on phones, in the page navigation.
  const mobilePreview=document.createElement('button');mobilePreview.id='premiumMobilePreview';mobilePreview.textContent='Ver';mobilePreview.setAttribute('aria-label','Vista previa del carrusel');mobilePreview.onclick=()=>previewButton.click();$('#pageOrder').after(mobilePreview);
  document.addEventListener('click',e=>{if(dialog.open&&e.target.closest('#textBtn,#photoBtn,#finishBtn,#slidesBtn'))dialog.close()},{capture:true});
  const pagePin=document.createElement('button');pagePin.id='premiumPagePin';pagePin.textContent='Fijar esta página';$('#pageOrderDialog header').after(pagePin);pagePin.onclick=()=>{if(blocked())return;window.FRAME_togglePageLock(S.currentSlide);pagePin.textContent=selectedSlide()?.frameLocked?'Liberar esta página':'Fijar esta página'};
  $('#pageOrder').addEventListener('click',()=>{pagePin.textContent=selectedSlide()?.frameLocked?'Liberar esta página':'Fijar esta página'});
  framePreviewWidth=function(){const [W,H]=imgSize();return Math.max(1,Math.min(wrap.clientWidth-48,600,Math.max(1,viewport.clientHeight-16)*W/H))};
  const render=renderStage;renderStage=function(){render();const padding=Math.max(0,(wrap.clientWidth-framePreviewWidth())/2);$('#stage').style.paddingLeft=padding+'px';$('#stage').style.paddingRight=padding+'px';sync()};
  // Scale the strip down as a navigation aid, using the same layer renderer.
  const film=renderFilmstrip;renderFilmstrip=function(){film();const [W,H]=imgSize(),k=52/H;$$('#filmstrip .thumb').forEach(el=>{const original=el.querySelector('.miniPage');const old=Math.min(64/W,92/H);original.style.width=W*old+'px';original.style.height=H*old+'px';original.style.transform='scale('+k/old+')';original.style.transformOrigin='top left';el.style.width=W*k+'px';el.style.height='52px'});const active=$('#filmstrip .thumb.on');if(active){const fs=$('#filmstrip');fs.scrollLeft=Math.max(0,active.offsetLeft-(fs.clientWidth-active.offsetWidth)/2)}};
  sync();
})();
