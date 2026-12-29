/* QR Code Generator for JavaScript, Copyright (c) 2009 Kazuhiko Arase, MIT license. https://github.com/kazuhikoarase/qrcode-generator */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}(function(){return qrcode});
/* XtreamTV - Xtream Codes API ile çalışan IPTV oynatıcı
 * Eski TV tarayıcıları için ES5 ile yazıldı (Tizen 3+, webOS 3+). */
(function () {
  'use strict';
  var APP_VERSION = '1.13.3';

  function $(s) { return document.querySelector(s); }
  function enc(s) { return encodeURIComponent(s); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function noop() {}

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('xtv.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('xtv.' + k, JSON.stringify(v)); } catch (e) {} }
  };

  var S = {
    acc: store.get('acc', null),
    info: null,
    section: 'live',
    catId: null,
    lastCat: {},
    cache: {},
    base: [],
    list: [],
    rendered: 0,
    favs: store.get('favs', { live: [], vod: [], series: [] }),
    pos: store.get('pos', {}),
    avd: store.get('avd', {}),
    fmt: store.get('fmt', 'm3u8'),
    seriesView: null,
    zoneFocus: {},
    play: null,
    returnFocus: null,
    minRating: 0,
    searchAll: null,
    sort: store.get('sort', 'default'),
    omdbKey: store.get('omdbKey', ''),
    imdb: store.get('imdb', {}),
    pref: extendPref(store.get('pref', {})),
    os: store.get('os', { key: '', user: '', pass: '', token: '', base: '' }),
    sub: null,
    yt: store.get('yt', { key: '', mine: [] })
  };
  function extendPref(p) {
    var d = { audio: 'tr', subs: 'tr', size: 'm', zoom: 'fit' };
    for (var k in p) d[k] = p[k];
    return d;
  }
  function savePref() { store.set('pref', S.pref); }
  function saveOs() { store.set('os', S.os); }
  var OMDB = window.XTV_OMDB || 'https://www.omdbapi.com/';
  var MIN_STEPS = [0, 5, 6, 7, 7.5, 8];
  var SORTS = ['default', 'rating', 'new', 'az'];
  var SORT_LABEL = { 'default': 'Sağlayıcı sırası', rating: 'En yüksek puan', 'new': 'En yeni eklenen', az: 'A-Z' };

  var TITLES = { find: 'Ara', live: 'Canlı TV', vod: 'Filmler', series: 'Diziler', settings: 'Ayarlar' };
  var CAT_ACTION = { live: 'get_live_categories', vod: 'get_vod_categories', series: 'get_series_categories' };
  var LIST_ACTION = { live: 'get_live_streams', vod: 'get_vod_streams', series: 'get_series' };
  var BATCH = 120;

  /* ---------------- Ağ ---------------- */
  function getJSON(url, timeout) {
    return new Promise(function (resolve, reject) {
      var x = new XMLHttpRequest();
      x.open('GET', url, true);
      x.timeout = timeout || 30000;
      x.onload = function () {
        if (x.status >= 200 && x.status < 300) {
          try { resolve(JSON.parse(x.responseText)); }
          catch (e) { reject(new Error('Sunucu geçerli bir yanıt vermedi. Adresin doğru olduğundan emin ol.')); }
        } else {
          reject(new Error('Sunucu hata döndürdü (' + x.status + ').'));
        }
      };
      x.onerror = function () { reject(new Error('Sunucuya ulaşılamadı. Adresi, portu ve internet bağlantısını kontrol et.')); };
      x.ontimeout = function () { reject(new Error('Sunucu ' + Math.round((timeout || 30000) / 1000) + ' saniye içinde yanıt vermedi. Tekrar dene ya da bir kategori seç.')); };
      x.send();
    });
  }

  function api(action, params) {
    var u = S.acc.server + '/player_api.php?username=' + enc(S.acc.user) + '&password=' + enc(S.acc.pass);
    if (action) u += '&action=' + action;
    if (params) for (var k in params) u += '&' + k + '=' + enc(params[k]);
    // Film ve dizi listeleri binlerce kayıt içerebilir; bunlara daha uzun süre tanı
    return getJSON(u, /^get_(vod_streams|series|live_streams)$/.test(action || '') ? 90000 : 30000);
  }

  function normServer(s) {
    s = (s || '').trim().replace(/\/+$/, '').replace(/\/player_api\.php.*$/i, '');
    if (s && !/^https?:\/\//i.test(s)) s = 'http://' + s;
    return s;
  }

  function streamUrl(type, it) {
    var p = S.acc.server + '/' + ({ live: 'live', vod: 'movie', episode: 'series' }[type]) +
      '/' + enc(S.acc.user) + '/' + enc(S.acc.pass) + '/';
    if (type === 'live') return p + it.stream_id + '.' + S.fmt;
    if (type === 'vod') return p + it.stream_id + '.' + (it.container_extension || 'mp4');
    return p + it.id + '.' + (it.container_extension || 'mp4');
  }

  function b64(s) {
    if (!s) return '';
    try { return decodeURIComponent(escape(atob(s))); } catch (e) {
      try { return atob(s); } catch (e2) { return s; }
    }
  }

  /* ---------------- Yardımcılar ---------------- */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.className = 'show';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.className = ''; }, 3000);
  }

  function showScreen(id) {
    ['login', 'main', 'player'].forEach(function (s) {
      $('#' + s).className = 'screen' + (s === id ? '' : ' hidden') + (s === 'main' && (S.section === 'settings' || S.section === 'find') ? ' no-cats' : '');
    });
  }
  function currentScreen() {
    if (!$('#player').classList.contains('hidden')) return 'player';
    if (!$('#main').classList.contains('hidden')) return 'main';
    return 'login';
  }

  function loginMsg(text, err) {
    var m = $('#login-msg');
    m.textContent = text || '';
    m.className = 'msg' + (err ? ' err' : '');
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function hhmm(ts) { var d = new Date(ts * 1000); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function dur(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return (h ? h + ':' + pad(m) : m) + ':' + pad(s);
  }

  /* ---------------- Uzaktan kumanda ile gezinme ---------------- */
  function focusables() {
    var name = currentScreen(), scr = $('#' + name);
    if (name === 'player') scr = P.layer === 'guide' ? $('#guide') : P.layer === 'menu' ? $('#pmenu') : P.layer === 'find' ? $('#pfind') : $('#pbar');
    else if (name === 'main' && D.open) scr = $('#detail');
    focusTick++;
    var all = scr.querySelectorAll('.f'), out = [], itemsBox = $('#items'), anyItem = false, seenList = {};
    for (var i = 0; i < all.length; i++) {
      // Uzun dikey listelerde (kategoriler, izlerken açılan listeler) yalnızca bir satır aday olur
      var par = all[i].parentNode, pid = par && par.id;
      var isRow = par && par.classList && par.classList.contains('hrow');
      if (FAST_LISTS[pid] || isRow) {
        if (isRow) { if (par._seen === focusTick) continue; par._seen = focusTick; }
        else { if (seenList[pid]) continue; seenList[pid] = 1; }
        var last = par._last && par._last.parentNode === par && par._last.offsetParent !== null ? par._last : null;
        if (!last) for (var q = i; q < all.length && all[q].parentNode === par; q++) if (all[q].offsetParent !== null && !all[q].disabled) { last = all[q]; break; }
        if (last) { last._fastBox = par; out.push(last); }
        continue;
      }
      // Ana listedeki yüzlerce afiş tek tek ölçülmez: yalnızca biri aday olur (hızlı yol: gridMove)
      if (all[i].parentNode === itemsBox) {
        if (anyItem) continue;
        var rem = S.zoneFocus.items;
        var pick = rem && rem.parentNode === itemsBox ? rem : itemsBox.querySelector('.item');
        if (pick && pick.offsetParent !== null) { pick._fastBox = itemsBox; out.push(pick); anyItem = true; }
        continue;
      }
      if (all[i].offsetParent !== null && !all[i].disabled) out.push(all[i]);
    }
    return out;
  }

  var FAST_LISTS = { 'cat-list': 1, 'g-cats': 1, 'g-items': 1 }, focusTick = 0;
  document.addEventListener('focusin', function (e) {
    var t = e.target, par = t && t.parentNode;
    if (par && (FAST_LISTS[par.id] || (par.classList && par.classList.contains('hrow')))) par._last = t;
  });
  // Öne çıkanlar sıralarında: sol / sağ aynı sırada, yukarı / aşağı komşu sıraya
  function rowMove(dir, cur) {
    var row = cur && cur.parentNode;
    if (!row || !row.classList || !row.classList.contains('hrow')) return false;
    if (dir === 'left' || dir === 'right') {
      var el = dir === 'right' ? cur.nextElementSibling : cur.previousElementSibling;
      if (!el) return dir === 'right';
      focusEl(el); return true;
    }
    var r = row;
    do { r = dir === 'down' ? r.nextElementSibling : r.previousElementSibling; } while (r && !(r.classList && r.classList.contains('hrow')));
    if (!r) return false;
    var t = r._last && r._last.parentNode === r ? r._last : r.querySelector('.item');
    if (!t) return false;
    focusEl(t); return true;
  }
  // Dikey listede yukarı / aşağı: bir önceki / sonraki satır, ölçüm yok
  function listMove(dir, cur) {
    var par = cur && cur.parentNode;
    if (!par || !FAST_LISTS[par.id] || (dir !== 'up' && dir !== 'down')) return false;
    var el = cur;
    for (;;) {
      el = dir === 'down' ? el.nextElementSibling : el.previousElementSibling;
      if (!el && dir === 'down' && par.id === 'g-items' && !G.series && G.rendered < G.list.length) {
        var before = G.rendered; guideRender();
        if (G.rendered === before) return false;
        el = cur; continue;
      }
      if (!el) return false;
      if (el.classList.contains('f') && !el.disabled && el.offsetParent !== null) { focusEl(el); return true; }
    }
  }

  // Ana listede (afiş ızgarası ya da satırlar) komşuyu sıra numarasından bul: ölçüm yok
  function gridCols(box) {
    var first = box.querySelector('.item');
    if (!first) return 1;
    if (box._cols && box._colsW === box.clientWidth && box._colsN === box.children.length) return box._cols;
    var top = first.offsetTop, n = 0, el = first;
    while (el && el.offsetTop === top) { n++; el = el.nextElementSibling; }
    box._cols = Math.max(1, n); box._colsW = box.clientWidth; box._colsN = box.children.length;
    return box._cols;
  }
  function gridMove(dir, cur) {
    var box = $('#items');
    if (!cur || cur.parentNode !== box || !cur.classList.contains('item')) return false;
    var items = box.children, i = Array.prototype.indexOf.call(items, cur), cols = gridCols(box), t = -1;
    if (dir === 'right') { if ((i + 1) % cols !== 0 && i + 1 < items.length) t = i + 1; else if (cols > 1 && i + 1 < items.length) return true; }
    else if (dir === 'left') { if (i % cols !== 0) t = i - 1; }
    else if (dir === 'down') {
      if (i + cols >= items.length && S.rendered < S.list.length && !S.seriesView) { renderMore(); items = box.children; }
      if (i + cols < items.length) t = i + cols;
      else if (Math.floor(i / cols) < Math.floor((items.length - 1) / cols)) t = items.length - 1;
      else return true;
    }
    else if (dir === 'up') { if (i - cols >= 0) t = i - cols; }
    if (t < 0) return false;
    var el = items[t];
    if (!el || !el.classList.contains('f')) return false;
    focusEl(el);
    return true;
  }

  function zoneOf(el) {
    while (el && el !== document.body) {
      if (el.getAttribute && el.getAttribute('data-zone')) return el.getAttribute('data-zone');
      el = el.parentNode;
    }
    return null;
  }

  function scrollParent(el) {
    var p = el.parentNode;
    while (p && p !== document.body) {
      if (/^(items|cat-list|settings|find|g-cats|g-items|pmenu-list|pf-res)$/.test(p.id)) return p;
      p = p.parentNode;
    }
    return null;
  }

  function focusEl(el) {
    if (!el) return;
    // Kaydırmayı kendimiz yapıyoruz; tarayıcının ayrıca kaydırması TV'de pahalı
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    var row = el.parentNode;
    if (row && row.classList && row.classList.contains('hrow')) {
      // Yatay sırada: öğe görünür kalsın, sıranın kendisi dikeyde kaydırılsın
      var l = el.offsetLeft, w = el.offsetWidth, pad = 40;
      if (l - pad < row.scrollLeft) row.scrollLeft = Math.max(0, l - pad);
      else if (l + w + pad > row.scrollLeft + row.clientWidth) row.scrollLeft = l + w + pad - row.clientWidth;
      var head = row.previousElementSibling, sp2 = row.parentNode;
      var rt = head ? head.offsetTop : row.offsetTop, rb = row.offsetTop + row.offsetHeight;
      if (rt - 20 < sp2.scrollTop) sp2.scrollTop = Math.max(0, rt - 20);
      else if (rb + 20 > sp2.scrollTop + sp2.clientHeight) sp2.scrollTop = rb + 20 - sp2.clientHeight;
      return;
    }
    var sp = scrollParent(el);
    if (!sp) return;
    var top = el.offsetTop, bottom = top + el.offsetHeight, margin = el.offsetHeight;
    if (top - margin < sp.scrollTop) sp.scrollTop = Math.max(0, top - margin);
    else if (bottom + margin > sp.scrollTop + sp.clientHeight) sp.scrollTop = bottom + margin - sp.clientHeight;
  }

  function move(dir) {
    var cur = document.activeElement;
    if (gridMove(dir, cur) || listMove(dir, cur) || rowMove(dir, cur)) return;
    var list = focusables();
    if (list.indexOf(cur) < 0) { focusEl(list[0]); return; }
    var r = cur.getBoundingClientRect();
    var best = null, bestScore = Infinity;
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el === cur) continue;
      // Uzun listeler tek aday: konumu listenin kutusu sayılır, seçilince o listede en son kalınan satıra gidilir
      var b = (el._fastBox && el._fastBox.contains(el) ? el._fastBox : el).getBoundingClientRect(), main, cross, overlap;
      if (dir === 'right' || dir === 'left') {
        main = dir === 'right' ? b.left - r.right : r.left - b.right;
        overlap = b.top < r.bottom && b.bottom > r.top;
        cross = overlap ? 0 : Math.min(Math.abs(b.top - r.bottom), Math.abs(r.top - b.bottom));
      } else {
        main = dir === 'down' ? b.top - r.bottom : r.top - b.bottom;
        overlap = b.left < r.right && b.right > r.left;
        cross = overlap ? Math.abs((b.left - r.left)) * 0.1 : Math.min(Math.abs(b.left - r.right), Math.abs(r.left - b.right)) + 50;
      }
      if (main < -2) continue;
      var score = Math.max(0, main) + cross * 3;
      if (score < bestScore) { bestScore = score; best = el; }
    }
    if (!best) return;
    // Başka bir bölgeye geçerken o bölgede en son bulunulan yere dön
    var z = zoneOf(best);
    if (z && z !== zoneOf(cur) && (dir === 'left' || dir === 'right')) {
      var remembered = S.zoneFocus[z];
      if (remembered && list.indexOf(remembered) >= 0) best = remembered;
    }
    focusEl(best);
  }

  document.addEventListener('focusin', function (e) {
    var z = zoneOf(e.target);
    if (z) S.zoneFocus[z] = e.target;
  });

  /* ---------------- Giriş ---------------- */
  function authOk(d) { return d && d.user_info && String(d.user_info.auth) === '1'; }
  function lowerFirst(s) { return s ? s.charAt(0).toLocaleLowerCase('tr') + s.slice(1) : s; }

  function doLogin(acc) {
    S.acc = acc;
    loginMsg('Bağlanılıyor…');
    return api().then(function (d) {
      if (authOk(d)) return d;
      // TV klavyeleri ilk harfi kendiliğinden büyütebiliyor: küçük harfle bir kez daha dene
      var alt = { server: acc.server, user: lowerFirst(acc.user), pass: lowerFirst(acc.pass) };
      if (alt.user === acc.user && alt.pass === acc.pass) return d;
      S.acc = alt;
      return api().then(function (d2) {
        if (authOk(d2)) {
          acc = alt;
          $('#in-user').value = alt.user; $('#in-pass').value = alt.pass;
          return d2;
        }
        S.acc = acc;
        return d;
      });
    }).then(function (d) {
      if (!authOk(d)) {
        var msg = d && d.user_info && d.user_info.message ? ' Sunucu mesajı: ' + d.user_info.message : '';
        throw new Error('Sunucu bu kullanıcı adı ve şifreyi kabul etmedi. “Şifreyi göster” ile yazdığını harf harf kontrol et; büyük-küçük harf farkı önemli.' + msg);
      }
      if (d.user_info.status && d.user_info.status !== 'Active') throw new Error('Hesap aktif değil (durum: ' + d.user_info.status + ').');
      S.info = d;
      store.set('acc', acc);
      var fm = d.user_info.allowed_output_formats;
      if (fm && fm.length && fm.indexOf(S.fmt) < 0) S.fmt = fm.indexOf('m3u8') >= 0 ? 'm3u8' : fm[0];
      loginMsg('');
      S.section = 'live';
      showScreen('main');
      openSection('live', true);
    }).catch(function (e) {
      showScreen('login');
      loginMsg(e.message, true);
      focusEl($('#btn-login'));
    });
  }

  $('#btn-login').addEventListener('click', function () {
    var acc = {
      server: normServer($('#in-server').value),
      user: $('#in-user').value.trim(),
      pass: $('#in-pass').value.trim()
    };
    if (!acc.server || !acc.user || !acc.pass) { loginMsg('Üç alanı da doldur.', true); return; }
    doLogin(acc);
  });

  $('#btn-showpass').addEventListener('click', function () {
    var inp = $('#in-pass'), show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    this.textContent = show ? 'Şifreyi gizle' : 'Şifreyi göster';
  });

  /* ---------------- Bölümler ve kategoriler ---------------- */
  function cached(key, loader) {
    if (S.cache[key]) return Promise.resolve(S.cache[key]);
    return loader().then(function (d) { S.cache[key] = d; return d; });
  }

  function openSection(sec, focusRail) {
    S.section = sec;
    S.seriesView = null;
    var rail = document.querySelectorAll('.rail-item');
    for (var i = 0; i < rail.length; i++) {
      rail[i].classList.toggle('active', rail[i].getAttribute('data-section') === sec);
      if (focusRail && rail[i].getAttribute('data-section') === sec) focusEl(rail[i]);
    }
    var panel = sec === 'settings' || sec === 'find';
    $('#main').classList.toggle('no-cats', panel);
    $('#items').classList.toggle('hidden', panel);
    $('#search').classList.toggle('hidden', panel);
    $('#settings').classList.toggle('hidden', sec !== 'settings');
    $('#find').classList.toggle('hidden', sec !== 'find');
    $('#hints').classList.toggle('hidden', panel);
    $('#content-count').textContent = '';
    updateFilterButtons();
    heroItem = null;
    $('#hero').classList.add('hidden');

    if (sec === 'settings') { $('#content-title').textContent = 'Ayarlar'; renderSettings(); return; }
    if (sec === 'find') { $('#content-title').textContent = 'Sesli ve yazılı arama'; findOpen(); return; }

    $('#cats-title').textContent = 'Kategoriler';
    $('#cat-list').innerHTML = '<p class="empty">Yükleniyor…</p>';
    $('#items').innerHTML = '';
    $('#content-title').textContent = TITLES[sec];

    return Promise.all([
      cached('cats|' + sec, function () { return api(CAT_ACTION[sec]); }),
      sec === 'live' ? Promise.resolve(null) : loadTrends()
    ]).then(function (r) {
      var cats = r[0];
      if (S.section !== sec) return;
      $('#cat-list').innerHTML = catListHtml(sec, cats);
      var last = S.lastCat[sec];
      if (last && !$('#cat-list .cat[data-cat="' + last + '"]')) last = null;
      // Filmler / Diziler her açılışta Öne çıkanlar ekranıyla başlar
      if ($('#cat-list .cat[data-cat="home"]')) last = 'home';
      openCat(last || (S.favs[sec].length ? 'fav' : '*'));
    }).catch(function (e) {
      $('#cat-list').innerHTML = '<p class="empty">' + esc(e.message) + '</p>';
    });
  }

  function loadList(sec, catId) {
    var all = catId === '*' || catId === 'fav';
    return cached('list|' + sec + '|' + (all ? '*' : catId), function () {
      return api(LIST_ACTION[sec], all ? null : { category_id: catId });
    });
  }

  function openCat(catId) {
    var sec = S.section;
    S.catId = catId;
    S.lastCat[sec] = catId;
    var btns = document.querySelectorAll('#cat-list .cat'), name = '';
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-cat') === String(catId);
      btns[i].classList.toggle('active', on);
      if (on) { name = btns[i].textContent; S.zoneFocus.cats = btns[i]; }
    }
    $('#content-title').textContent = name || TITLES[sec];
    $('#content-count').textContent = '';
    $('#search').value = '';
    $('#items').className = sec === 'live' ? 'rows' : 'grid';
    $('#items').innerHTML = '<p class="empty">Yükleniyor…</p>';
    S.zoneFocus.items = null;
    S.trendCat = /^tr:/.test(catId) || catId === 'home';
    updateFilterButtons();
    if (catId === 'home') { openHome(); return; }
    if (S.trendCat) { openTrendCat(catId); return; }

    loadList(sec, catId).then(function (arr) {
      if (S.section !== sec || S.catId !== catId || S.seriesView) return;
      arr = Array.isArray(arr) ? arr : [];
      if (catId === 'fav') {
        var ids = S.favs[sec];
        arr = arr.filter(function (it) { return ids.indexOf(String(idOf(sec, it))) >= 0; });
      }
      S.base = arr;
      applyFilter();
    }).catch(function (e) {
      $('#items').innerHTML = '<p class="empty">' + esc(e.message) + '</p>';
    });
  }

  function idOf(sec, it) { return sec === 'series' ? it.series_id : it.stream_id; }
  function isFav(sec, it) { return S.favs[sec].indexOf(String(idOf(sec, it))) >= 0; }

  /* ---------------- Puanlar (sağlayıcı + IMDb) ---------------- */
  function providerRating(it) {
    var r = parseFloat(it.rating);
    if (!(r > 0)) { var r5 = parseFloat(it.rating_5based); if (r5 > 0) r = r5 * 2; }
    if (!(r > 0)) return 0;
    if (r > 10) r = r / 10;
    return Math.round(r * 10) / 10;
  }
  function imdbKey(sec, it) { return sec + '|' + idOf(sec, it); }
  // IMDb puanı alınmışsa onu, yoksa sağlayıcının verdiği puanı kullan
  function ratingOf(sec, it) {
    var v = S.imdb[imdbKey(sec, it)];
    if (v > 0) return { v: v, imdb: true };
    return { v: providerRating(it), imdb: false };
  }
  function badgeHtml(sec, it) {
    var r = ratingOf(sec, it);
    if (!r.v) return '';
    return '<span class="rate' + (r.imdb ? ' imdb' : '') + (r.v < 5 ? ' low' : '') + '">' +
      (r.imdb ? 'IMDb ' : '★ ') + r.v.toFixed(1) + '</span>';
  }
  function addedOf(it) { return +(it.added || it.last_modified || 0); }

  function filtersVisible() { return S.section === 'vod' || S.section === 'series'; }
  function updateFilterButtons() {
    var show = filtersVisible() && !S.seriesView && !S.trendCat;
    $('#filters').classList.toggle('hidden', !show);
    $('#btn-min').textContent = S.minRating ? 'Puan: ' + S.minRating + ' ve üzeri' : 'Puan: tümü';
    $('#btn-min').classList.toggle('on', S.minRating > 0);
    $('#btn-sort').textContent = SORT_LABEL[S.sort];
    $('#btn-sort').classList.toggle('on', S.sort !== 'default');
  }
  $('#btn-min').addEventListener('click', function () {
    S.minRating = MIN_STEPS[(MIN_STEPS.indexOf(S.minRating) + 1) % MIN_STEPS.length];
    updateFilterButtons(); applyFilter();
  });
  $('#btn-sort').addEventListener('click', function () {
    S.sort = SORTS[(SORTS.indexOf(S.sort) + 1) % SORTS.length];
    store.set('sort', S.sort);
    updateFilterButtons(); applyFilter();
  });

  function normText(t) {
    return String(t || '').toLocaleLowerCase('tr').replace(/[.:_\-|()\[\]]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function applyFilter() {
    var q = normText($('#search').value);
    var sec = S.section, rated = filtersVisible() && !S.trendCat;
    // Arama, seçili kategoriyle sınırlı kalmasın: tüm bölüm içinde ara
    var source = q && S.searchAll && S.searchAll.sec === sec ? S.searchAll.list : S.base;
    var words = q ? q.split(' ') : [];
    var list = !q ? source.slice() : source.filter(function (it) {
      var n = normText(it.name);
      for (var w = 0; w < words.length; w++) if (n.indexOf(words[w]) < 0) return false;
      return true;
    });
    if (rated && S.minRating > 0) {
      list = list.filter(function (it) { return ratingOf(sec, it).v >= S.minRating; });
    }
    if (rated && S.sort === 'rating') list.sort(function (a, b) { return ratingOf(sec, b).v - ratingOf(sec, a).v; });
    else if (rated && S.sort === 'new') list.sort(function (a, b) { return addedOf(b) - addedOf(a); });
    else if (rated && S.sort === 'az') list.sort(function (a, b) { return String(a.name).localeCompare(String(b.name), 'tr'); });
    S.list = list;
    S.rendered = 0;
    if ($('#items').classList.contains('home')) $('#items').className = 'grid';
    $('#items').innerHTML = '';
    var total = source.length;
    if (!S.seriesView) {
      var catBtn = $('#cat-list .cat.active');
      $('#content-title').textContent = q ? '“' + $('#search').value.trim() + '” araması' : (catBtn ? catBtn.textContent : TITLES[sec]);
    }
    $('#content-count').textContent = !list.length ? '' : list.length === total ? total : list.length + ' / ' + total;
    if (!S.list.length) {
      $('#items').innerHTML = '<p class="empty">' + (
        q ? '“' + esc(q) + '” ile eşleşen içerik yok' + (rated && S.minRating > 0 ? ' (puan filtresi açık)' : '') + '.' :
        rated && S.minRating > 0 && total ? S.minRating + ' ve üzeri puanlı içerik yok. Yukarıdaki puan filtresini düşür.' :
        S.catId === 'fav' ? 'Henüz favori yok. Bir içeriğin üzerindeyken kumandadaki kırmızı tuşa (klavyede F) bas.' :
        'Bu kategoride içerik yok.') + '</p>';
      return;
    }
    renderMore();
    if (heroVisible()) heroUpdate(sec, S.list[0]);
  }

  var searchTimer;
  $('#search').addEventListener('input', function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      var sec = S.section;
      if (!$('#search').value.trim() || sec === 'settings') { applyFilter(); return; }
      if (S.searchAll && S.searchAll.sec === sec) { applyFilter(); return; }
      loadList(sec, '*').then(function (all) {
        S.searchAll = { sec: sec, list: Array.isArray(all) ? all : [] };
        if (S.section === sec) applyFilter();
      }).catch(function () { applyFilter(); });
    }, 300);
  });

  function itemHtml(sec, it, i) {
    if (it._trend) return trendItemHtml(it, i);
    var fav = isFav(sec, it) ? ' fav' : '';
    if (sec === 'live') {
      var logo = it.stream_icon ? '<img class="logo" src="' + esc(it.stream_icon) + '" onerror="this.style.visibility=\'hidden\'">' : '<span class="logo"></span>';
      return '<button class="f item' + fav + '" data-i="' + i + '"><span class="num">' + esc(it.num || i + 1) + '</span>' +
        logo + '<span class="name">' + esc(it.name) + '</span></button>';
    }
    var img = sec === 'series' ? it.cover : it.stream_icon;
    return '<button class="f item' + fav + '" data-i="' + i + '"><div class="poster"><span class="ph">' + esc(it.name) + '</span>' +
      (img ? '<img src="' + esc(img) + '" loading="lazy" onerror="this.remove()">' : '') +
      badgeHtml(sec, it) + '</div><span class="name">' + esc(it.name) + '</span></button>';
  }

  function renderMore() {
    var end = Math.min(S.list.length, S.rendered + BATCH), html = '';
    for (var i = S.rendered; i < end; i++) html += itemHtml(S.section, S.list[i], i);
    $('#items').insertAdjacentHTML('beforeend', html);
    S.rendered = end;
  }

  $('#items').addEventListener('focusin', function (e) {
    var el = e.target.closest && e.target.closest('.item');
    if (!el || S.seriesView) return;
    var i = +el.getAttribute('data-i');
    if (i > S.rendered - 20 && S.rendered < S.list.length) renderMore();
    if (!S.trendCat) queueImdb(i);
    heroUpdate(S.section, S.list[i]);
  });

  $('#items').addEventListener('scroll', function () {
    var el = this;
    if (S.seriesView || S.rendered >= S.list.length) return;
    if (el.scrollTop + el.clientHeight > el.scrollHeight - 800) renderMore();
  });

  $('#rail').addEventListener('click', function (e) {
    var b = e.target.closest('.rail-item');
    if (b) openSection(b.getAttribute('data-section'), true);
  });

  $('#cat-list').addEventListener('click', function (e) {
    var b = e.target.closest('.cat');
    if (!b) return;
    if (S.seriesView) {
      if (b.getAttribute('data-back')) closeSeries();
      else showSeason(b.getAttribute('data-season'));
      return;
    }
    openCat(b.getAttribute('data-cat'));
  });

  $('#items').addEventListener('click', function (e) {
    var b = e.target.closest('.item');
    if (!b) return;
    var i = +b.getAttribute('data-i');
    if (S.seriesView) {
      var sv = S.seriesView, flat = flattenEpisodes({ episodes: sv.all }), fi = flat.indexOf(sv.eps[i]);
      startPlayback(flat, fi < 0 ? 0 : fi, 'episode', { name: sv.series.name, info: sv.info });
      return;
    }
    var it = S.list[i];
    if (S.section === 'live') startPlayback(S.list, i, 'live');
    else if (it._trend) { if (it._match) openDetail(S.section, it._match, b); else openTrendDetail(it, b); }
    else openDetail(S.section, it, b);
  });

  function toggleFav() {
    var el = document.activeElement;
    if (!el || !el.classList.contains('item') || S.seriesView || S.section === 'find') return;
    var sec = S.section, it = S.list[+el.getAttribute('data-i')];
    if (!it) return;
    if (it._trend) {
      if (!it._match) { toast('Bu içerik sağlayıcında yok, favoriye eklenemez.'); return; }
      it = it._match;
    }
    var id = String(idOf(sec, it)), arr = S.favs[sec], k = arr.indexOf(id);
    if (k >= 0) { arr.splice(k, 1); toast(it.name + ' favorilerden çıkarıldı'); }
    else { arr.push(id); toast(it.name + ' favorilere eklendi'); }
    el.classList.toggle('fav', k < 0);
    store.set('favs', S.favs);
  }

  /* ---------------- IMDb (OMDb API, isteğe bağlı) ----------------
   * Sağlayıcı puanı çoğu panelde TMDB'den gelir. OMDb anahtarı girilirse
   * ekranda gezilen içeriklerin gerçek IMDb puanı alınıp cihazda saklanır. */
  var omdbQueue = [], omdbPending = {}, omdbBusy = 0, omdbStopped = false, imdbSaveTimer;

  function cleanTitle(n) {
    var t = String(n || '');
    t = t.replace(/^\s*(\[[^\]]*\]|\|[^|]*\||[A-Z]{2,3}\s*[:|]|[A-Z]{2,3}\s+-)\s*/, '');
    t = t.replace(/\[[^\]]*\]/g, ' ').replace(/\(\s*(19|20)\d{2}\s*\)/g, ' ');
    t = t.replace(/\b(4K|UHD|FHD|HD|SD|HEVC|H\.?265|x265|1080p|720p|2160p|MULTI|DUAL|TR ?DUB|DUBLAJ|ALTYAZI(LI)?)\b/gi, ' ');
    t = t.replace(/\s[-–|]\s*(19|20)\d{2}\s*$/, ' ');
    return t.replace(/\s+/g, ' ').replace(/[\s\-–|:]+$/, '').trim();
  }
  function yearOf(it, info) {
    var m = String(it.name || '').match(/\((19|20)\d{2}\)|\s[-–]\s*((19|20)\d{2})\s*$/);
    if (m) return (m[0].match(/(19|20)\d{2}/) || [])[0];
    var d = (info && (info.releasedate || info.releaseDate || info.release_date)) || it.year || it.releaseDate || '';
    return (String(d).match(/(19|20)\d{2}/) || [])[0] || '';
  }

  function omdb(params) {
    var u = OMDB + '?apikey=' + enc(S.omdbKey);
    for (var k in params) if (params[k]) u += '&' + k + '=' + enc(params[k]);
    return getJSON(u).then(function (d) {
      if (d && d.Response === 'False' && /api key|limit/i.test(d.Error || '')) {
        omdbStopped = true;
        toast(/limit/i.test(d.Error) ? 'OMDb günlük sorgu sınırı doldu. IMDb puanları yarın devam eder.' : 'OMDb anahtarı geçersiz. Ayarlar’dan kontrol et.');
        throw new Error('stop');
      }
      var r = d && parseFloat(d.imdbRating);
      return r > 0 ? r : 0;
    });
  }

  function lookupImdb(job) {
    var type = job.sec === 'vod' ? 'movie' : 'series';
    var title = cleanTitle(job.it.name), year = yearOf(job.it);
    return omdb({ t: title, y: year, type: type }).then(function (r) {
      if (r) return r;
      // Bulunamadıysa sağlayıcıdan orijinal adı / IMDb kimliğini al ve tekrar dene
      if (job.sec !== 'vod') return year ? omdb({ t: title, type: type }) : 0;
      return api('get_vod_info', { vod_id: job.it.stream_id }).then(function (d) {
        var info = (d && d.info) || {};
        var imdbId = info.imdb_id || (String(info.imdb_url || '').match(/tt\d+/) || [])[0];
        if (imdbId) return omdb({ i: imdbId });
        var o = cleanTitle(info.o_name || info.original_name || '');
        if (o && o !== title) return omdb({ t: o, y: yearOf({}, info), type: type });
        return year ? omdb({ t: title, type: type }) : 0;
      });
    });
  }

  function queueImdb(from) {
    if (!S.omdbKey || omdbStopped || !filtersVisible() || S.seriesView) return;
    // Yeni bir yere gelindiyse eski istekleri bırak, odaktaki ve sonraki birkaç içeriğe öncelik ver
    omdbQueue = [];
    for (var i = Math.max(0, from - 2); i < Math.min(S.list.length, from + 12); i++) {
      var it = S.list[i], k = imdbKey(S.section, it);
      if (S.imdb[k] === undefined && !omdbPending[k]) omdbQueue.push({ k: k, sec: S.section, it: it });
    }
    pumpImdb();
  }

  function pumpImdb() {
    while (omdbBusy < 2 && omdbQueue.length && !omdbStopped) {
      (function (job) {
        omdbBusy++; omdbPending[job.k] = true;
        lookupImdb(job).then(function (r) { finishImdb(job, r); }, function (e) {
          if (e && e.message !== 'stop') finishImdb(job, 0);
        }).then(function () {
          omdbBusy--; delete omdbPending[job.k]; pumpImdb();
        });
      })(omdbQueue.shift());
    }
  }

  function finishImdb(job, r) {
    S.imdb[job.k] = Math.round((r || 0) * 10) / 10;
    clearTimeout(imdbSaveTimer);
    imdbSaveTimer = setTimeout(function () { store.set('imdb', S.imdb); }, 1500);
    if (S.section !== job.sec || S.seriesView) return;
    var idx = S.list.indexOf(job.it);
    var el = idx >= 0 && $('#items .item[data-i="' + idx + '"] .poster');
    if (!el) return;
    var old = el.querySelector('.rate');
    if (old) el.removeChild(old);
    el.insertAdjacentHTML('beforeend', badgeHtml(job.sec, job.it));
  }

  /* ---------------- Yeni ve trend (GitHub'daki günlük trends.json) ----------------
   * Liste her gün GitHub Actions'ta hazırlanır (Netflix Top 10 + TMDB).
   * Her başlık IPTV sağlayıcının kütüphanesinde aranır; bulunursa doğrudan açılır. */
  var TRENDS_URL = window.XTV_TRENDS || 'https://raw.githubusercontent.com/fundigundi99-max/XtreamTV/main/trends.json';
  var trendsPromise = null, trendsData = null, libIndex = {};

  function loadTrends() {
    if (trendsPromise) return trendsPromise;
    trendsPromise = getJSON(TRENDS_URL + '?t=' + Math.floor(Date.now() / 600000), 8000).then(function (d) {
      trendsData = d || {};
      store.set('trends', trendsData);
      return trendsData;
    }).catch(function () {
      trendsData = store.get('trends', null) || {};
      return trendsData;
    });
    return trendsPromise;
  }

  function trendSections(sec) {
    var d = trendsData || {};
    return (sec === 'vod' ? d.movie : sec === 'series' ? d.tv : null) || [];
  }

  function catListHtml(sec, cats) {
    var html = '', tr = trendSections(sec);
    if (tr.length) {
      html += '<div class="cat-head">Yeni ve trend</div>' +
        '<button class="f cat trend home" data-cat="home">Öne çıkanlar</button>' + tr.map(function (t) {
        return '<button class="f cat trend" data-cat="tr:' + esc(t.id) + '">' + esc(t.title) + '</button>';
      }).join('') + '<div class="cat-head">Kütüphane</div>';
    }
    var list = [{ category_id: 'fav', category_name: 'Favoriler' }, { category_id: '*', category_name: 'Tümü' }].concat(Array.isArray(cats) ? cats : []);
    return html + list.map(function (c) {
      return '<button class="f cat" data-cat="' + esc(c.category_id) + '">' + esc(c.category_name) + '</button>';
    }).join('');
  }

  // Başlıkları karşılaştırmak için sadeleştir: büyük/küçük harf, Türkçe harfler, noktalama
  function normKey(s) {
    var t = cleanTitle(s || '').toLocaleLowerCase('tr');
    t = t.replace(/ı/g, 'i').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u');
    try { t = t.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) {}
    return t.replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function buildIndex(sec, list) {
    var ix = libIndex[sec];
    if (ix && ix.n === list.length) return ix.map;
    var map = {};
    list.forEach(function (it) {
      var k = normKey(it.name);
      if (k) (map[k] = map[k] || []).push(it);
    });
    libIndex[sec] = { n: list.length, map: map };
    return map;
  }

  function matchLib(x, map) {
    var keys = [x.t, x.o, x.a], found = null;
    for (var i = 0; i < keys.length && !found; i++) {
      var k = keys[i] && normKey(keys[i]);
      var hits = k && map[k];
      if (!hits) continue;
      found = hits[0];
      if (x.y && hits.length > 1) {
        for (var j = 0; j < hits.length; j++) if (+yearOf(hits[j]) === +x.y) { found = hits[j]; break; }
      }
    }
    return found;
  }

  function openTrendCat(catId) {
    var sec = S.section, id = catId.slice(3);
    var secData = trendSections(sec).filter(function (t) { return t.id === id; })[0];
    if (!secData) { $('#items').innerHTML = '<p class="empty">Bu liste artık yok. Listeleri yenilemek için uygulamayı yeniden aç.</p>'; return; }
    $('#content-title').textContent = secData.title;
    loadList(sec, '*').catch(function () { return []; }).then(function (lib) {
      if (S.section !== sec || S.catId !== catId || S.seriesView) return;
      var map = buildIndex(sec, Array.isArray(lib) ? lib : []);
      S.base = secData.items.map(function (x) {
        var it = { _trend: true, name: x.t, x: x };
        it._match = matchLib(x, map);
        return it;
      });
      var have = S.base.filter(function (it) { return it._match; }).length;
      applyFilter();
      $('#content-count').textContent = have + ' / ' + S.base.length + ' sağlayıcında var';
    });
  }

  // Öne çıkanlar: her trend listesi yan yana kaydırılan tek bir sıra; Top 10 listelerinde büyük sıra numarası
  function openHome() {
    var sec = S.section, secs = trendSections(sec);
    $('#content-title').textContent = 'Öne çıkanlar';
    $('#items').className = 'grid home';
    loadList(sec, '*').catch(function () { return []; }).then(function (lib) {
      if (S.section !== sec || S.catId !== 'home' || S.seriesView) return;
      var map = buildIndex(sec, Array.isArray(lib) ? lib : []), all = [], html = '';
      secs.forEach(function (t) {
        if (!t.items || !t.items.length) return;
        var start = all.length, have = 0;
        t.items.forEach(function (x) {
          var it = { _trend: true, name: x.t, x: x };
          it._match = matchLib(x, map);
          if (it._match) have++;
          all.push(it);
        });
        var top = t.items.some(function (x) { return x.n; });
        html += '<h3 class="row-h">' + esc(t.title) + '<span>' + have + ' / ' + t.items.length + ' sağlayıcında var</span></h3>' +
          '<div class="hrow' + (top ? ' top10' : '') + '">' +
          all.slice(start).map(function (it, k) { return trendItemHtml(it, start + k, top); }).join('') + '</div>';
      });
      S.base = all; S.list = all; S.rendered = all.length;
      $('#items').innerHTML = html || '<p class="empty">Trend listeleri henüz hazır değil.</p>';
      $('#content-count').textContent = '';
    });
  }

  function trendItemHtml(it, i, big) {
    var x = it.x, m = it._match, sec = S.section;
    var img = x.p || (m && (sec === 'series' ? m.cover : m.stream_icon));
    var fav = m && isFav(sec, m) ? ' fav' : '';
    return '<button class="f item' + fav + (m ? '' : ' missing') + '" data-i="' + i + '">' +
      (big && x.n ? '<span class="tnum">' + x.n + '</span>' : '') +
      '<div class="poster"><span class="ph">' + esc(x.t) + '</span>' +
      (img ? '<img src="' + esc(img) + '" loading="lazy" onerror="this.remove()">' : '') +
      (x.r ? '<span class="rate">★ ' + (+x.r).toFixed(1) + '</span>' : '') +
      (x.n && !big ? '<span class="rank">' + x.n + '</span>' : '') +
      (m ? '' : '<span class="nope">Sağlayıcında yok</span>') +
      '</div><span class="name">' + esc(x.t) + (x.y ? ' (' + x.y + ')' : '') + '</span></button>';
  }

  function heroTrend(it) {
    var x = it.x;
    $('#h-title').textContent = x.t;
    var meta = (x.r ? '<span class="h-rate">★ ' + (+x.r).toFixed(1) + '</span>' : '') + (x.y ? '<span>' + x.y + '</span>' : '') +
      (x.n ? '<span>Bu hafta ' + x.n + '. sırada</span>' : '') + (x.w > 1 ? '<span>' + x.w + ' haftadır listede</span>' : '') +
      '<span class="' + (it._match ? 'h-have' : 'h-miss') + '">' + (it._match ? 'Sağlayıcında var' : 'Sağlayıcında yok') + '</span>';
    $('#h-meta').innerHTML = meta;
    $('#h-plot').textContent = x.d || '';
    var bg = x.b || x.p;
    $('#hero .h-bg').style.backgroundImage = bg ? 'url("' + String(bg).replace(/"/g, '%22') + '")' : 'none';
    $('#hero').classList.toggle('soft', !x.b);
  }

  // Sağlayıcıda olmayan trend içerik için bilgi sayfası
  function openTrendDetail(it, fromEl) {
    var x = it.x;
    D.open = true; D.sec = S.section; D.it = null; D.trend = it; D.fromEl = fromEl;
    $('#detail').classList.remove('hidden');
    $('#detail').innerHTML =
      (x.b || x.p ? '<div class="d-bg" style="background-image:url(\'' + esc(x.b || x.p).replace(/'/g, '%27') + '\')"></div>' : '') +
      '<div class="d-shade"></div><div class="d-body">' +
        '<div class="d-poster">' + (x.p ? '<img src="' + esc(x.p) + '" onerror="this.remove()">' : '') + '</div>' +
        '<div class="d-text"><h1>' + esc(x.t) + '</h1>' + (x.o ? '<div class="d-orig">' + esc(x.o) + '</div>' : '') +
          '<div class="d-meta">' + (x.r ? '<span class="d-rate">★ ' + (+x.r).toFixed(1) + '</span>' : '') + (x.y ? '<span>' + x.y + '</span>' : '') +
            (x.n ? '<span>Bu hafta ' + x.n + '. sırada</span>' : '') + '</div>' +
          '<p class="d-plot">' + esc(x.d || 'Bu içerik için konu bilgisi yok.') + '</p>' +
          '<p class="d-note">Bu içerik IPTV sağlayıcının kütüphanesinde bulunamadı. Farklı bir adla eklenmiş olabilir; kütüphanede aratabilirsin.</p>' +
          '<div class="d-actions"><button class="f btn primary" data-act="searchlib">Kütüphanede ara</button><button class="f btn" data-act="back">Geri</button></div>' +
        '</div></div>';
    focusEl($('#detail .d-actions .btn'));
  }

  function searchLibrary(title) {
    openCat('*');
    var q = cleanTitle(title);
    $('#search').value = q;
    var sec = S.section;
    loadList(sec, '*').then(function (all) {
      S.searchAll = { sec: sec, list: Array.isArray(all) ? all : [] };
      if (S.section !== sec || $('#search').value !== q) return;
      applyFilter();
      focusEl($('#items .item') || $('#search'));
    });
  }

  /* ---------------- Sesli ve yazılı arama (kanal, film, dizi) ---------------- */
  // Kanal, film ve dizilerde birlikte arar. Türkçe ya da İngilizce söylenen adlar Wikidata ile
  // diğer dildeki adlarına çevrilir (ör. "Yüzüklerin Efendisi" -> "The Lord of the Rings").
  // Tanıma hatalarına karşı: tanıyıcının tüm alternatifleri, sesli benzerlik ve harf benzerliği kullanılır.
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var F = { lang: store.get('findLang', 'tr'), q: '', res: null, rec: null, busy: 0, rendered: false };
  var FIND_SECS = [['live', 'Kanallar'], ['vod', 'Filmler'], ['series', 'Diziler']];
  var NUMW = { bir: '1', iki: '2', uc: '3', dort: '4', bes: '5', alti: '6', yedi: '7', sekiz: '8', dokuz: '9', on: '10',
    one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10' };
  var findIx = {};

  /* --- Konuşma tanıma (ana ekran ve oynatıcı ortak) --- */
  // o: { onText(t), onFinal(t, alternatifler), onState(dinliyor), onFail(kod) }
  function listen(o) {
    if (F.rec) { try { F.rec.abort(); } catch (e) {} F.rec = null; }
    if (!SR || F.srBroken) { o.onFail(F.srBroken || ''); return; }
    var r, got = false;
    try { r = new SR(); } catch (e) { o.onFail(''); return; }
    r.lang = F.lang === 'en' ? 'en-US' : 'tr-TR';
    r.interimResults = true;
    r.maxAlternatives = 5;
    r.continuous = false;
    F.rec = r;
    o.onState(true);
    r.onresult = function (ev) {
      var res = ev.results[ev.results.length - 1];
      if (!res || !res[0]) return;
      o.onText(res[0].transcript);
      if (res.isFinal && !got) {
        got = true;
        var alts = [];
        for (var i = 1; i < res.length; i++) if (res[i].transcript && alts.indexOf(res[i].transcript) < 0) alts.push(res[i].transcript);
        o.onFinal(res[0].transcript, alts);
      }
    };
    r.onerror = function (ev) {
      var e = ev && ev.error;
      if (e === 'aborted') return;
      if (e === 'no-speech') { o.onFail('no-speech'); return; }
      // İzin yok / servis kapalı: bu açılışta bir daha deneme, doğrudan TV klavyesinin mikrofonuna geç
      if (e === 'not-allowed' || e === 'service-not-allowed' || e === 'network' || e === 'audio-capture') F.srBroken = e;
      o.onFail(e || 'error');
    };
    r.onend = function () { if (F.rec === r) F.rec = null; o.onState(false); };
    try { r.start(); } catch (e) { F.rec = null; o.onState(false); o.onFail('start'); }
  }
  function stopListen() { if (F.rec) { try { F.rec.abort(); } catch (e) {} F.rec = null; } }
  function langName2() { return F.lang === 'en' ? 'English' : 'Türkçe'; }
  function noMicText(code) {
    if (code === 'no-speech') return 'Ses duyulamadı. Tekrar dene ve kumandayı ağzına yakın tut.';
    return 'Klavye açıldı: kumandadaki mikrofon tuşuna basılı tutup söyle, bırakınca arama kendiliğinden başlar. ' +
      'Türkçe / İngilizce için klavyedeki dil (küre) tuşuyla dili değiştir.' + (code ? ' (' + code + ')' : '');
  }
  // Konuşma tanıma yoksa: arama kutusunu seç ve TV klavyesini aç (mikrofon tuşu klavyeye yazar)
  function kbVoice(inp) {
    if (!inp) return;
    focusEl(inp);
    try { inp.select(); } catch (e) {}
    try { inp.click(); } catch (e) {}
  }
  // Kutuya yazılan ya da söylenen metin yazmayı bırakınca kendiliğinden aranır
  function autoSearch(inp, run) {
    var t = 0, last = '';
    function go() { clearTimeout(t); t = setTimeout(function () { var v = inp.value.trim(); if (v && v !== last) { last = v; run(v); } }, 900); }
    inp.addEventListener('input', go);
    inp.addEventListener('change', go);
  }

  /* --- Eşleştirme --- */
  function qKeys(q) {
    var k = normKey(q), out = [k];
    var n = k.split(' ').map(function (w) { return NUMW[w] || w; }).join(' ');
    if (n !== k) out.push(n);
    return out.filter(Boolean);
  }
  // Sesli benzerlik anahtarı: tanıyıcının yazım farklarını (w/v, sch/ş, z/s, çift harf…) yok sayar
  function phon(c) {
    return c.replace(/sch/g, 's').replace(/sh/g, 's').replace(/ch/g, 'c').replace(/ph/g, 'f').replace(/th/g, 't')
      .replace(/ck/g, 'k').replace(/w/g, 'v').replace(/q/g, 'k').replace(/x/g, 'ks').replace(/z/g, 's').replace(/y/g, 'i')
      .replace(/(.)\1+/g, '$1');
  }
  // Ünsüz iskeleti: ünlüleri yanlış duyulan sözcükleri yakalar ("brekin bed" ~ "breaking bad")
  function skel(p) { return p.replace(/ng/g, 'n').replace(/[aeiou]/g, '').replace(/(.)\1+/g, '$1'); }
  function bigrams(s) {
    var m = {}, n = 0;
    for (var i = 0; i < s.length - 1; i++) { var g = s.substr(i, 2); m[g] = (m[g] || 0) + 1; n++; }
    return { m: m, n: n };
  }
  function dice(s, qb) {
    if (s.length < 2 || !qb.n) return 0;
    var used = {}, hit = 0;
    for (var i = 0; i < s.length - 1; i++) {
      var g = s.substr(i, 2), c = qb.m[g];
      if (c && (used[g] || 0) < c) { used[g] = (used[g] || 0) + 1; hit++; }
    }
    return 2 * hit / (s.length - 1 + qb.n);
  }

  function findIndex(sec, list) {
    var ix = findIx[sec];
    if (ix && ix.n === list.length) return ix.e;
    var e = new Array(list.length);
    for (var i = 0; i < list.length; i++) {
      var k = normKey(list[i].name), c = k.replace(/ /g, '');
      var ph = phon(c);
      e[i] = { it: list[i], k: k, s: ' ' + k + ' ', c: c, p: ph, sk: skel(ph) };
    }
    findIx[sec] = { n: list.length, e: e };
    return e;
  }

  function mkVariant(k, w) {
    var c = k.replace(/ /g, ''), p = phon(c);
    var sk = skel(p);
    return { k: k, c: c, p: p, w: w, b: bigrams(p), sk: sk, sb: bigrams(sk), words: k.split(' ') };
  }

  function findScore(en, v, fuzzy) {
    if (!v.k || !en.k) return 0;
    var pen = Math.min(20, Math.max(0, en.k.length - v.k.length) / 4);
    if (!fuzzy) {
      if (en.k === v.k) return 100;
      if (en.c === v.c) return 95;
      if (en.s.indexOf(' ' + v.k + ' ') >= 0) return 80 - pen;
      if (v.c.length >= 3 && en.c.indexOf(v.c) >= 0) return 62 - pen;
      var ok = 0;
      for (var i = 0; i < v.words.length; i++) if (v.words[i].length > 1 && en.k.indexOf(v.words[i]) >= 0) ok++;
      if (v.words.length > 1 && ok === v.words.length) return 45 - pen;
      return 0;
    }
    if (en.p === v.p) return 70;
    if (v.p.length >= 4 && en.p.indexOf(v.p) >= 0) return 56 - pen;
    var L = en.p.length, Q = v.p.length;
    if (Q < 3 || L < Q * 0.5 || L > Q * 2.2) return 0;
    var d = dice(en.p, v.b), sc = d >= 0.62 ? 20 + d * 35 - pen / 2 : 0;
    if (v.sk.length >= 4) {
      var d2 = dice(en.sk, v.sb);
      if (d2 >= 0.7) sc = Math.max(sc, 15 + d2 * 30 - pen / 2);
    }
    return sc;
  }

  function findMatch(list, variants, max) {
    function pass(fuzzy) {
      var out = [];
      for (var i = 0; i < list.length; i++) {
        var best = 0;
        for (var v = 0; v < variants.length; v++) {
          var sc = findScore(list[i], variants[v], fuzzy) * variants[v].w;
          if (sc > best) best = sc;
        }
        if (best > 0) out.push({ it: list[i].it, sc: best });
      }
      return out;
    }
    var out = pass(false);
    if (out.length < 3) {
      var seen = {}; out.forEach(function (x) { seen[x.it.name + '|' + (x.it.stream_id || x.it.series_id)] = 1; });
      pass(true).forEach(function (x) { if (!seen[x.it.name + '|' + (x.it.stream_id || x.it.series_id)]) out.push(x); });
    }
    out.sort(function (a, b) { return b.sc - a.sc || String(a.it.name).length - String(b.it.name).length; });
    return out.slice(0, max).map(function (x) { return x.it; });
  }

  // Wikidata: söylenen adın diğer dillerdeki film/dizi adları
  function findAltTitles(q) {
    var langs = F.lang === 'en' ? ['en', 'tr'] : ['tr', 'en'];
    var base = 'https://www.wikidata.org/w/api.php?format=json&origin=*';
    return getJSON(base + '&action=wbsearchentities&type=item&limit=6&language=' + langs[0] + '&uselang=' + langs[0] + '&search=' + enc(q), 6000).then(function (d) {
      var ids = ((d && d.search) || []).map(function (x) { return x.id; }).slice(0, 6);
      if (!ids.length) return [];
      return getJSON(base + '&action=wbgetentities&props=labels|aliases|descriptions&languages=tr|en|de&ids=' + ids.join('|'), 6000).then(function (r) {
        var out = [], ents = (r && r.entities) || {};
        ids.forEach(function (id) {
          var e = ents[id]; if (!e) return;
          var desc = ['en', 'tr', 'de'].map(function (l) { return e.descriptions && e.descriptions[l] ? e.descriptions[l].value : ''; }).join(' ');
          if (!/film|movie|series|serie|dizi|sitcom|anime|miniseries|show|programm|program|drama|cartoon|çizgi/i.test(desc)) return;
          ['tr', 'en', 'de'].forEach(function (l) {
            if (e.labels && e.labels[l]) out.push(e.labels[l].value);
            ((e.aliases && e.aliases[l]) || []).slice(0, 3).forEach(function (a) { out.push(a.value); });
          });
        });
        return out;
      });
    }).catch(function () { return []; });
  }

  // Ortak arama: { res: {live, vod, series}, total, altN }
  function findSearch(q, alts) {
    var lists = FIND_SECS.map(function (x) { return loadList(x[0], '*').catch(function () { return []; }); });
    return Promise.all([Promise.all(lists), findAltTitles(q)]).then(function (r) {
      var base = [], seen = {};
      function add(t, w) {
        qKeys(t).forEach(function (k) { if (k && !seen[k]) { seen[k] = 1; base.push(mkVariant(k, w)); } });
      }
      add(q, 1);
      (alts || []).forEach(function (a, i) { add(a, 0.9 - i * 0.03); });
      var direct = base.slice();
      r[1].forEach(function (t) { add(t, 0.92); });
      var res = {}, total = 0;
      FIND_SECS.forEach(function (x, i) {
        var arr = Array.isArray(r[0][i]) ? r[0][i] : [];
        res[x[0]] = findMatch(findIndex(x[0], arr), x[0] === 'live' ? direct : base, 30);
        total += res[x[0]].length;
      });
      return { res: res, total: total, altN: r[1].length };
    });
  }

  function altChips(alts, cls) {
    if (!alts || !alts.length) return '';
    return '<div class="find-alts"><span>Bunu mu demek istedin:</span>' + alts.slice(0, 4).map(function (a) {
      return '<button class="f chip ' + cls + '" data-q="' + esc(a) + '">' + esc(a) + '</button>';
    }).join('') + '</div>';
  }

  /* --- Ana ekrandaki Ara bölümü --- */
  function findOpen() {
    if (!F.rendered) {
      F.rendered = true;
      $('#find').innerHTML =
        '<div class="find-bar">' +
          '<button id="find-mic" class="f btn primary find-mic"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span>Konuş</span></button>' +
          '<button class="f chip find-lang" data-lang="tr">Türkçe</button>' +
          '<button class="f chip find-lang" data-lang="en">English</button>' +
          '<input id="find-q" class="f" type="search" placeholder="Kanal, film ya da dizi adı" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">' +
        '</div>' +
        '<p id="find-status" class="find-status"></p>' +
        '<div id="find-altbox"></div>' +
        '<div id="find-res"></div>';
      $('#find-q').addEventListener('keydown', function (e) {
        if (e.keyCode === 13) { e.preventDefault(); findRun(this.value); }
      });
      autoSearch($('#find-q'), function (v) { findRun(v, null, true); });
      $('#find').addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        if (b.id === 'find-mic') { findListen(); return; }
        if (b.classList.contains('find-lang')) { F.lang = b.getAttribute('data-lang'); store.set('findLang', F.lang); findLangUi(); if (F.q) findRun(F.q); return; }
        if (b.classList.contains('falt')) { $('#find-q').value = b.getAttribute('data-q'); findRun(b.getAttribute('data-q')); return; }
        if (b.classList.contains('item')) findPick(b);
      });
      findLangUi();
      findStatus(SR ? 'Konuş’a bas (ya da kumandadaki yeşil tuşa) ve kanal, film ya da dizi adını söyle.'
        : noMicText(''));
    }
  }

  function findLangUi() {
    var b = document.querySelectorAll('.find-lang');
    for (var i = 0; i < b.length; i++) b[i].classList.toggle('on', b[i].getAttribute('data-lang') === F.lang);
  }
  function findStatus(t) { var el = $('#find-status'); if (el) el.textContent = t || ''; }
  function micUi(id, on) {
    var b = $('#' + id); if (!b) return;
    b.classList.toggle('rec', on);
    b.querySelector('span').textContent = on ? 'Dinliyorum…' : 'Konuş';
  }

  function findListen() {
    if (F.rec) { stopListen(); return; }
    listen({
      onState: function (on) { micUi('find-mic', on); if (on) findStatus('Dinliyorum (' + langName2() + ')… Söyleyince kendiliğinden arar.'); },
      onText: function (t) { $('#find-q').value = t; },
      onFinal: function (t, alts) { findRun(t, alts); },
      onFail: function (code) { findStatus(noMicText(code)); if (code !== 'no-speech') kbVoice($('#find-q')); }
    });
  }

  function findRun(q, alts, keep) {
    stopListen();
    q = String(q || '').trim();
    F.q = q;
    if (!q) { findStatus('Bir ad söyle ya da yaz.'); return; }
    var job = ++F.busy;
    findStatus('“' + q + '” aranıyor…');
    $('#find-altbox').innerHTML = altChips(alts, 'falt');
    $('#find-res').innerHTML = '<p class="empty">Aranıyor…</p>';
    findSearch(q, alts).then(function (r) {
      if (job !== F.busy) return;
      F.res = r.res;
      findRender(q, r.total, r.altN, keep);
    });
  }

  function findRender(q, total, altN, keep) {
    var html = '';
    FIND_SECS.forEach(function (x) {
      var arr = F.res[x[0]];
      if (!arr.length) return;
      html += '<h3 class="find-h">' + x[1] + ' <span>' + arr.length + '</span></h3>' +
        '<div class="' + (x[0] === 'live' ? 'rows' : 'grid') + ' find-group" data-sec="' + x[0] + '">' +
        arr.map(function (it, i) { return itemHtml(x[0], it, i); }).join('') + '</div>';
    });
    $('#find-res').innerHTML = html || '<p class="empty">“' + esc(q) + '” için kanal, film ya da dizi bulunamadı. Farklı söylemeyi ya da ' +
      (F.lang === 'tr' ? 'English' : 'Türkçe') + ' adını denemeyi düşünebilirsin.</p>';
    findStatus(total ? '“' + q + '” için ' + total + ' sonuç' + (altN ? ' (Türkçe ve İngilizce adlarıyla birlikte)' : '') : '');
    var first = $('#find-res .item');
    if (first && !keep) focusEl(first);
  }

  function findPick(b) {
    var g = b.closest('.find-group');
    if (!g) return;
    var sec = g.getAttribute('data-sec'), it = F.res[sec][+b.getAttribute('data-i')];
    if (!it) return;
    if (sec === 'live') {
      loadList('live', '*').then(function (all) {
        var i = all.indexOf(it);
        if (i < 0) startPlayback([it], 0, 'live'); else startPlayback(all, i, 'live');
      });
      return;
    }
    openDetail(sec, it, b);
  }

  // Ana ekranda yeşil tuş: Ara bölümünü aç ve hemen dinlemeye başla
  function quickFind() {
    if (D.open) closeDetail();
    if (S.section !== 'find') openSection('find');
    focusEl($('#find-mic'));
    findListen();
  }

  /* ---------------- Vitrin: odaktaki film / dizinin görseli ve konusu ---------------- */
  var heroTimer, heroItem = null;
  function heroVisible() { return (S.section === 'vod' || S.section === 'series') && !S.seriesView; }
  function heroUpdate(sec, it) {
    $('#hero').classList.toggle('hidden', !heroVisible());
    if (!heroVisible() || !it || it === heroItem) return;
    heroItem = it;
    clearTimeout(heroTimer);
    if (it._trend) { heroTrend(it); return; }
    var rt = ratingOf(sec, it);
    $('#h-title').textContent = cleanTitle(it.name) || it.name;
    var meta = (rt.v ? '<span class="h-rate">' + (rt.imdb ? 'IMDb ' : '★ ') + rt.v.toFixed(1) + '</span>' : '');
    var y = yearOf(it); if (y) meta += '<span>' + y + '</span>';
    $('#h-meta').innerHTML = meta;
    $('#h-plot').textContent = '';
    var img = sec === 'series' ? it.cover : it.stream_icon;
    // Görseller yalnızca kumanda bir öğede durunca değişir: hızlı gezinirken her afişte büyük resim çizilmez
    heroTimer = setTimeout(function () {
      if (heroItem !== it) return;
      $('#hero .h-bg').style.backgroundImage = img ? 'url("' + String(img).replace(/"/g, '%22') + '")' : 'none';
      $('#hero').classList.add('soft');
      heroTimer = setTimeout(heroInfo, 350);
    }, 180);
    function heroInfo() {
      detailInfo(sec, it).then(function (d) {
        if (heroItem !== it) return;
        var info = (d && d.info) || {};
        var bg = firstImg(info.backdrop_path);
        if (bg) { $('#hero .h-bg').style.backgroundImage = 'url("' + String(bg).replace(/"/g, '%22') + '")'; $('#hero').classList.remove('soft'); }
        var extra = [fmtDuration(info), info.genre].filter(Boolean);
        if (!yearOf(it) && yearOf({}, info)) extra.unshift(yearOf({}, info));
        $('#h-meta').innerHTML += extra.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
        $('#h-plot').textContent = info.plot || info.description || '';
      }).catch(noop);
    }
  }

  /* ---------------- Film / dizi bilgi sayfası ---------------- */
  var D = { open: false, it: null, sec: null, fromEl: null };

  function fmtDuration(info) {
    var s = +info.duration_secs || 0;
    if (!s && info.duration) {
      var p = String(info.duration).split(':');
      if (p.length === 3) s = (+p[0]) * 3600 + (+p[1]) * 60 + (+p[2]);
      else if (/^\d+$/.test(info.duration)) s = +info.duration * 60;
    }
    if (!s && +info.episode_run_time) s = +info.episode_run_time * 60;
    if (!s) return '';
    var h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60);
    return (h ? h + ' sa ' : '') + (m ? m + ' dk' : '');
  }
  function firstImg(v) { return Array.isArray(v) ? (v[0] || '') : (v || ''); }
  function shortList(s, n) {
    var a = String(s || '').split(/\s*,\s*/).filter(Boolean);
    return a.length > n ? a.slice(0, n).join(', ') + ' ve diğerleri' : a.join(', ');
  }

  function detailInfo(sec, it) {
    return sec === 'vod'
      ? cached('vodinfo|' + it.stream_id, function () { return api('get_vod_info', { vod_id: it.stream_id }); })
      : cached('seriesinfo|' + it.series_id, function () { return api('get_series_info', { series_id: it.series_id }); });
  }

  function openDetail(sec, it, fromEl) {
    D.open = true; D.sec = sec; D.it = it; D.fromEl = fromEl; D.trend = null;
    $('#detail').classList.remove('hidden');
    renderDetail({}, 'loading');
    detailInfo(sec, it).then(function (d) {
      if (D.open && D.it === it) renderDetail((d && d.info) || {});
    }).catch(function (e) {
      if (D.open && D.it === it) renderDetail({}, e.message);
    });
  }

  function closeDetail() {
    D.open = false;
    $('#detail').classList.add('hidden');
    $('#detail').innerHTML = '';
    if (D.fromEl && document.body.contains(D.fromEl)) focusEl(D.fromEl);
  }

  function renderDetail(info, state) {
    var it = D.it, sec = D.sec, keepFocus = document.activeElement && document.activeElement.getAttribute('data-act');
    var title = info.name || it.name;
    var orig = info.o_name || info.original_name || '';
    var rt = ratingOf(sec, it), ir = parseFloat(info.rating);
    var rating = rt.v ? (rt.imdb ? 'IMDb ' : '★ ') + rt.v.toFixed(1) : ir > 0 ? '★ ' + (ir > 10 ? ir / 10 : ir).toFixed(1) : '';
    var meta = [yearOf(it, info), fmtDuration(info), info.genre, info.country].filter(Boolean);
    var plot = info.plot || info.description || '';
    var cast = info.cast || info.actors || '';
    var director = info.director || '';
    var poster = info.movie_image || info.cover_big || info.cover || it.stream_icon || it.cover || '';
    var bg = firstImg(info.backdrop_path) || poster;

    var acts = [];
    if (sec === 'vod') {
      var pos = S.pos['vod|' + it.stream_id];
      if (pos) acts.push(['resume', 'Devam et (' + dur(pos) + ')'], ['start', 'Baştan izle']);
      else acts.push(['play', 'İzle']);
    } else {
      acts.push(['episodes', 'Bölümler']);
    }
    acts.push(['fav', isFav(sec, it) ? 'Favorilerden çıkar' : 'Favorilere ekle']);

    var people = '';
    if (director) people += '<div class="d-row"><span>Yönetmen</span>' + esc(shortList(director, 3)) + '</div>';
    if (cast) people += '<div class="d-row"><span>Oyuncular</span>' + esc(shortList(cast, 8)) + '</div>';

    $('#detail').innerHTML =
      (bg ? '<div class="d-bg" style="background-image:url(\'' + esc(bg).replace(/'/g, '%27') + '\')"></div>' : '') +
      '<div class="d-shade"></div>' +
      '<div class="d-body">' +
        '<div class="d-poster">' + (poster ? '<img src="' + esc(poster) + '" onerror="this.remove()">' : '') + '</div>' +
        '<div class="d-text">' +
          '<h1>' + esc(title) + '</h1>' +
          (orig && orig !== title ? '<div class="d-orig">' + esc(orig) + '</div>' : '') +
          '<div class="d-meta">' + (rating ? '<span class="d-rate">' + esc(rating) + '</span>' : '') +
            meta.map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('') + '</div>' +
          '<p class="d-plot">' + (state === 'loading' ? 'Bilgiler yükleniyor…' : state ? esc(state) : plot ? esc(plot) : 'Sağlayıcı bu içerik için konu bilgisi göndermiyor.') + '</p>' +
          people +
          '<div class="d-actions">' + acts.map(function (a, i) {
            return '<button class="f btn' + (i === 0 ? ' primary' : '') + '" data-act="' + a[0] + '">' + a[1] + '</button>';
          }).join('') + '</div>' +
          '<div class="d-hint">Geri: listeye dön     Kırmızı: favori</div>' +
        '</div>' +
      '</div>';
    focusEl((keepFocus && $('#detail [data-act="' + keepFocus + '"]')) || $('#detail .d-actions .btn'));
  }

  function detailFav() {
    var sec = D.sec, it = D.it, id = String(idOf(sec, it)), arr = S.favs[sec], k = arr.indexOf(id);
    if (k >= 0) { arr.splice(k, 1); toast(it.name + ' favorilerden çıkarıldı'); }
    else { arr.push(id); toast(it.name + ' favorilere eklendi'); }
    store.set('favs', S.favs);
    if (D.fromEl) D.fromEl.classList.toggle('fav', k < 0);
    var b = $('#detail [data-act="fav"]');
    if (b) b.textContent = k < 0 ? 'Favorilerden çıkar' : 'Favorilere ekle';
  }

  $('#detail').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b || !D.open) return;
    var act = b.getAttribute('data-act'), it = D.it, from = D.fromEl, tr = D.trend;
    if (act === 'fav') { detailFav(); return; }
    D.trend = null;
    closeDetail();
    if (act === 'back') return;
    if (act === 'searchlib') { searchLibrary(tr.x.t); return; }
    if (act === 'episodes') {
      if (S.section !== 'series') { var sp = openSection('series'); if (sp && sp.then) sp.then(function () { openSeries(it, null); }); else openSeries(it, null); return; }
      openSeries(it, from); return;
    }
    if (act === 'start') { delete S.pos['vod|' + it.stream_id]; store.set('pos', S.pos); }
    var idx = S.list.indexOf(it);
    if (idx < 0) startPlayback([it], 0, 'vod');
    else startPlayback(S.list, idx, 'vod');
  });

  /* ---------------- Diziler ---------------- */
  function openSeries(series, fromEl) {
    toast('Bölümler yükleniyor…');
    cached('seriesinfo|' + series.series_id, function () { return api('get_series_info', { series_id: series.series_id }); }).then(function (d) {
      var eps = (d && d.episodes) || {};
      var seasons = Object.keys(eps).sort(function (a, b) { return a - b; });
      if (!seasons.length) { toast('Bu dizi için bölüm bulunamadı.'); return; }
      $('#toast').className = '';
      seasons.forEach(function (s) {
        (eps[s] || []).forEach(function (ep) { if (ep._season == null) ep._season = ep.season != null && ep.season !== '' ? ep.season : s; });
      });
      S.seriesView = { series: series, all: eps, eps: [], fromEl: fromEl, info: (d && d.info) || {} };
      updateFilterButtons();
      $('#hero').classList.add('hidden'); heroItem = null;
      $('#cats-title').textContent = series.name;
      $('#cat-list').innerHTML = '<button class="f cat" data-back="1">‹ Dizilere dön</button>' +
        seasons.map(function (s) { return '<button class="f cat" data-season="' + esc(s) + '">' + esc(s) + '. sezon</button>'; }).join('');
      showSeason(seasons[0], true);
    }).catch(function (e) { toast(e.message); });
  }

  function showSeason(season, focusFirst) {
    var sv = S.seriesView;
    sv.season = season;
    sv.eps = sv.all[season] || [];
    var btns = document.querySelectorAll('#cat-list .cat');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('active', btns[i].getAttribute('data-season') === season);
    $('#content-title').textContent = sv.series.name + ', ' + season + '. sezon';
    $('#content-count').textContent = sv.eps.length;
    $('#items').className = 'rows';
    $('#items').innerHTML = sv.eps.map(function (ep, i) {
      var d = ep.info && (ep.info.duration || (ep.info.duration_secs ? dur(ep.info.duration_secs) : ''));
      var watched = S.pos['episode|' + ep.id] ? ' · yarıda kaldı' : '';
      return '<button class="f item" data-i="' + i + '"><span class="num">' + esc(ep.episode_num || i + 1) + '</span>' +
        '<span class="name">' + esc(ep.title || ('Bölüm ' + (i + 1))) + '</span><span class="meta">' + esc((d || '') + watched) + '</span></button>';
    }).join('');
    S.zoneFocus.items = null;
    if (focusFirst) focusEl($('#items .item'));
  }

  function closeSeries() {
    var from = S.seriesView && S.seriesView.fromEl;
    S.seriesView = null;
    updateFilterButtons();
    var sec = S.section, catId = S.catId, q = $('#search').value;
    $('#cats-title').textContent = 'Kategoriler';
    // Kategori ve listeyi önbellekten yeniden kur
    cached('cats|' + sec, function () { return api(CAT_ACTION[sec]); }).then(function (cats) {
      $('#cat-list').innerHTML = catListHtml(sec, cats);
      var btns = document.querySelectorAll('#cat-list .cat');
      for (var i = 0; i < btns.length; i++) {
        if (btns[i].getAttribute('data-cat') === String(catId)) { btns[i].classList.add('active'); S.zoneFocus.cats = btns[i]; }
      }
      $('#content-title').textContent = S.zoneFocus.cats ? S.zoneFocus.cats.textContent : TITLES[sec];
      $('#search').value = q;
      $('#items').className = 'grid';
      var idx = from ? +from.getAttribute('data-i') : 0;
      $('#items').innerHTML = '';
      S.rendered = 0;
      $('#content-count').textContent = S.list.length === S.base.length ? S.list.length : S.list.length + ' / ' + S.base.length;
      updateFilterButtons();
      while (S.rendered <= idx && S.rendered < S.list.length) renderMore();
      focusEl($('#items .item[data-i="' + idx + '"]') || $('#items .item'));
    });
  }

  /* ---------------- Ayarlar ---------------- */
  /* ---------------- Anahtarları telefondan al ---------------- */
  // TV bir kod üretir ve QR olarak gösterir. Telefondaki keys.html anahtarları bu kodla şifreleyip
  // ntfy.sh üzerindeki rastgele bir kanala gönderir; TV kanalı dinler, çözer ve kaydeder.
  // Kanal adı ve şifre anahtarı koddan tek yönlü üretilir: kanalı gören biri kodu ve içeriği bilemez.
  var KEYS_PAGE = window.XTV_KEYS_PAGE || 'https://fundigundi99-max.github.io/XtreamTV/keys.html';
  var KX_RELAY = 'https://ntfy.sh/';
  var KX_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var KX = { code: '', topic: '', timer: 0, until: 0 };

  function kxUtf8(s) { var u = unescape(encodeURIComponent(s)), a = []; for (var i = 0; i < u.length; i++) a.push(u.charCodeAt(i)); return a; }
  function kxFromUtf8(a) { var s = ''; for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return decodeURIComponent(escape(s)); }
  function kxSha256(bytes) {
    var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
      0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
      0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
      0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var m = bytes.slice(), l = bytes.length * 8, i, j;
    m.push(0x80);
    while (m.length % 64 !== 56) m.push(0);
    for (i = 7; i >= 0; i--) m.push(i >= 4 ? 0 : (l >>> (i * 8)) & 0xff);
    var w = new Array(64);
    function rr(x, n) { return (x >>> n) | (x << (32 - n)); }
    for (var o = 0; o < m.length; o += 64) {
      for (i = 0; i < 16; i++) w[i] = (m[o + i * 4] << 24) | (m[o + i * 4 + 1] << 16) | (m[o + i * 4 + 2] << 8) | m[o + i * 4 + 3];
      for (i = 16; i < 64; i++) {
        var s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var t1 = (h + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        var t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var out = [];
    for (i = 0; i < 8; i++) for (j = 3; j >= 0; j--) out.push((H[i] >>> (j * 8)) & 0xff);
    return out;
  }
  function kxHex(b) { var s = ''; for (var i = 0; i < b.length; i++) s += (b[i] < 16 ? '0' : '') + b[i].toString(16); return s; }
  function kxNorm(code) { return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function kxTopic(code) { return 'xtv' + kxHex(kxSha256(kxUtf8('topic:' + kxNorm(code)))).slice(0, 24); }
  function kxCrypt(bytes, code) {
    var out = [], ks = [], blk = 0;
    for (var i = 0; i < bytes.length; i++) {
      if (!ks.length) ks = kxSha256(kxUtf8('key:' + kxNorm(code) + ':' + (blk++)));
      out.push(bytes[i] ^ ks.shift());
    }
    return out;
  }
  function kxNewCode() {
    var s = '', r = new Uint8Array(10);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(r);
    else for (var j = 0; j < 10; j++) r[j] = Math.floor(Math.random() * 256);
    for (var i = 0; i < 10; i++) s += KX_ALPHA.charAt(r[i] % KX_ALPHA.length);
    return s;
  }

  function kxStart() {
    kxStop();
    KX.code = kxNewCode();
    KX.topic = kxTopic(KX.code);
    KX.until = Date.now() + 15 * 60000;
    var url = KEYS_PAGE + '#' + KX.code, qr = '';
    try {
      var q = qrcode(0, 'M'); q.addData(url); q.make();
      qr = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
    } catch (e) {}
    $('#kx-box').innerHTML =
      '<div class="kx-qr">' + qr + '</div>' +
      '<div class="kx-text">' +
        '<p>Telefonun kamerasıyla QR kodu okut. Açılan sayfaya anahtarlarını yapıştır ve <b>TV’ye gönder</b>’e bas.</p>' +
        '<p>QR okutamazsan telefonda şu adresi aç ve kodu yaz:</p>' +
        '<p class="kx-url">' + esc(KEYS_PAGE.replace(/^https:\/\//, '')) + '</p>' +
        '<p class="kx-code">' + KX.code.slice(0, 5) + '-' + KX.code.slice(5) + '</p>' +
        '<p id="kx-status" class="msg">Telefondan gönderilmesi bekleniyor…</p>' +
      '</div>';
    KX.timer = setInterval(kxPoll, 3000);
    kxPoll();
  }
  function kxStop() { clearInterval(KX.timer); KX.timer = 0; }
  function kxStatus(t, err) { var m = $('#kx-status'); if (m) { m.textContent = t; m.className = 'msg' + (err ? ' err' : ''); } }

  function kxPoll() {
    if (S.section !== 'settings' || currentScreen() !== 'main' || Date.now() > KX.until) {
      kxStop();
      if (Date.now() > KX.until) kxStatus('Süre doldu. Yeni kod için düğmeye tekrar bas.', true);
      return;
    }
    var x = new XMLHttpRequest(), topic = KX.topic, code = KX.code;
    x.open('GET', KX_RELAY + topic + '/json?poll=1&since=20m', true);
    x.timeout = 10000;
    x.onload = function () {
      if (topic !== KX.topic || x.status !== 200) return;
      var lines = String(x.responseText || '').split('\n'), got = null;
      for (var i = 0; i < lines.length; i++) {
        try {
          var ev = JSON.parse(lines[i]);
          if (ev.event !== 'message' || !ev.message) continue;
          var bin = atob(ev.message), bytes = [];
          for (var j = 0; j < bin.length; j++) bytes.push(bin.charCodeAt(j));
          var d = JSON.parse(kxFromUtf8(kxCrypt(bytes, code)));
          if (d && d.xtv === 1) got = d;
        } catch (e) {}
      }
      if (got) { kxStop(); kxApply(got); }
    };
    x.send();
  }

  function kxApply(d) {
    var done = [];
    if (d.os && (d.os.key || d.os.user || d.os.pass)) {
      if (d.os.key) S.os.key = String(d.os.key).trim();
      if (d.os.user) S.os.user = String(d.os.user).trim();
      if (d.os.pass) S.os.pass = String(d.os.pass);
      S.os.token = ''; S.os.base = '';
      saveOs(); done.push('altyazı');
    }
    if (d.yt) { S.yt.key = String(d.yt).trim(); saveYt(); done.push('YouTube'); }
    if (d.omdb) { S.omdbKey = String(d.omdb).trim(); store.set('omdbKey', S.omdbKey); omdbStopped = false; done.push('IMDb'); }
    renderSettings();
    var msg = done.length ? 'Kaydedildi: ' + done.join(', ') + ' anahtarı.' : 'Telefondan boş form geldi, hiçbir şey değişmedi.';
    toast(msg);
    var st = $('#kx-box');
    if (st) st.innerHTML = '<p class="msg">' + esc(msg) + ' Aşağıdaki bölümlerde görebilirsin.</p>';
    focusEl($('#btn-kx'));
  }

  function renderSettings() {
    var kxKeep = KX.timer && $('#kx-box') ? $('#kx-box').innerHTML : '';
    var u = (S.info && S.info.user_info) || {};
    var exp = u.exp_date ? new Date(u.exp_date * 1000).toLocaleDateString('tr-TR') : 'Sınırsız';
    var fm = u.allowed_output_formats && u.allowed_output_formats.length ? u.allowed_output_formats : ['m3u8', 'ts'];
    var row = function (a, b) { return '<div class="set-row"><span>' + a + '</span><span>' + esc(b) + '</span></div>'; };
    $('#settings').innerHTML =
      '<div class="set-block"><h3>Hesap</h3>' +
        row('Kullanıcı', u.username || S.acc.user) + row('Durum', u.status || '-') +
        row('Bitiş tarihi', exp) + row('Bağlantı', (u.active_cons || 0) + ' / ' + (u.max_connections || '-')) +
        row('Sunucu', S.acc.server) +
        row('Uygulama', APP_VERSION + (window.XTV_SOURCE === 'github' ? ' (GitHub’dan güncel)' : window.XTV_SOURCE === 'cache' ? ' (GitHub’a ulaşılamadı, son indirilen)' : ' (TV’deki kopya)')) +
      '</div>' +
      '<div class="set-block"><h3>Hız ölçümü</h3>' +
        '<p>Uygulama yavaşlarsa bu bölümün fotoğrafını gönder. Tuş tepkisi 150 ms’nin altındaysa iyi, 300 ms’nin üstündeyse yavaştır. ' +
        'Tuş tepkisi iyi ama yayın açılışı uzunsa yavaşlık sağlayıcıdan ya da internet bağlantısındandır.</p>' +
        '<div id="pm-box">' + pmHtml() + '</div>' +
        '<button class="f btn" id="btn-pm">Yenile</button>' +
      '</div>' +
      '<div class="set-block"><h3>Canlı yayın biçimi</h3>' +
        '<p>Kanallar açılmıyor ya da takılıyorsa diğer biçimi dene. TV\'lerde ikisi de genelde çalışır, bilgisayar tarayıcısında HLS gerekir.</p>' +
        fm.map(function (f) {
          return '<button class="f btn opt' + (f === S.fmt ? ' active' : '') + '" data-fmt="' + esc(f) + '">' + (f === 'm3u8' ? 'HLS (m3u8)' : f === 'ts' ? 'MPEG-TS (ts)' : esc(f)) + '</button>';
        }).join('') +
      '</div>' +
      '<div class="set-block"><h3>Ses ve altyazı</h3>' +
        '<p>Film ya da dizi başladığında uygulanır. İzlerken de değiştirebilirsin: filmde yukarı/aşağı, canlı yayında sol/sağ tuşuyla alttaki çubuğu aç.</p>' +
        prefRow('Ses dili', 'audio', [['tr', 'Türkçe varsa Türkçe'], ['orig', 'Dosyanın varsayılanı']]) +
        prefRow('Altyazı', 'subs', [['off', 'Kapalı'], ['tr', 'Türkçe varsa aç'], ['auto', 'Türkçe, yoksa indir']]) +
        prefRow('Yazı boyutu', 'size', [['s', 'Küçük'], ['m', 'Orta'], ['l', 'Büyük']]) +
      '</div>' +
      '<div class="set-block"><h3>Anahtarları telefondan al</h3>' +
        '<p>Altyazı, YouTube ve IMDb anahtarlarını telefondan tek seferde gönder; kumandayla uzun anahtar yazmana gerek kalmaz.</p>' +
        '<button class="f btn primary" id="btn-kx">' + (KX.timer ? 'Yeni kod üret' : 'Telefondan gönder') + '</button>' +
        '<div id="kx-box"></div>' +
      '</div>' +
      '<div class="set-block os-inputs"><h3>Altyazı indirme</h3>' +
        '<p>Altyazılar opensubtitles.com’dan indirilir. Sitede ücretsiz bir hesap aç, profilindeki "API consumers" bölümünden yeni bir uygulama oluştur ve verilen API anahtarını buraya yaz. ' +
        'Kullanıcı adı ve şifre isteğe bağlı, ama girersen günlük indirme hakkın artar. İndirilen altyazılar TV’de saklanır; aynı filmi tekrar açınca hakkın harcanmaz.</p>' +
        '<input id="in-os-key" class="f" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="API anahtarı" value="' + esc(S.os.key) + '">' +
        '<input id="in-os-user" class="f" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Kullanıcı adı (isteğe bağlı)" value="' + esc(S.os.user) + '">' +
        '<input id="in-os-pass" class="f" type="password" autocomplete="off" autocapitalize="off" placeholder="Şifre (isteğe bağlı)" value="' + esc(S.os.pass) + '">' +
        '<button class="f btn" id="btn-os">Kaydet ve dene</button>' +
        '<p id="os-status" class="msg"></p>' +
      '</div>' +
      '<div class="set-block os-inputs"><h3>YouTube (çoklu ekran)</h3>' +
        '<p>Çoklu ekranda YouTube araması ve canlı yayınlar için ücretsiz bir YouTube Data API anahtarı gerekir. console.cloud.google.com’da bir proje oluştur, ' +
        '"YouTube Data API v3"ü etkinleştir ve "Kimlik bilgileri" bölümünden bir API anahtarı oluştur. Günlük ücretsiz kota yaklaşık 100 aramaya yeter; hazır kanallardan birini açmak da bir arama sayılır.</p>' +
        '<input id="in-yt-key" class="f" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="YouTube API anahtarı" value="' + esc(S.yt.key) + '">' +
        '<button class="f btn" id="btn-yt">Kaydet ve dene</button>' +
        '<p id="yt-status" class="msg"></p>' +
      '</div>' +
      '<div class="set-block"><h3>IMDb puanları</h3>' +
        '<p>Afişlerdeki ★ puanı sağlayıcının verdiği puandır (çoğunlukla TMDB). Gerçek IMDb puanını görmek için omdbapi.com adresinden ücretsiz bir anahtar al ve buraya yaz. ' +
        'Ücretsiz anahtar günde 1000 sorgu hakkı verir; puanlar gezdiğin içerikler için alınır ve cihazda saklanır. ' +
        'Puan filtresi ve sıralama, IMDb puanı alınmış içeriklerde onu, diğerlerinde sağlayıcı puanını kullanır.</p>' +
        '<input id="in-omdb" class="f" type="text" autocomplete="off" placeholder="OMDb API anahtarı" value="' + esc(S.omdbKey) + '" style="max-width:24rem;margin-bottom:1rem">' +
        '<button class="f btn" id="btn-omdb">Anahtarı kaydet</button>' +
        '<button class="f btn" id="btn-imdb-clear">Kayıtlı IMDb puanlarını sil (' + Object.keys(S.imdb).length + ')</button>' +
      '</div>' +
      '<div class="set-block"><h3>Veriler</h3><p>Sağlayıcı yeni kanal ya da film eklediyse listeleri yenile.</p>' +
        '<button class="f btn" id="btn-refresh">Listeleri yenile</button>' +
        '<button class="f btn" id="btn-logout">Çıkış yap</button></div>';
    if (kxKeep) $('#kx-box').innerHTML = kxKeep;
  }

  function prefRow(label, key, opts) {
    return '<div class="pref-row"><span class="pref-label">' + label + '</span>' + opts.map(function (o) {
      return '<button class="f btn opt' + (S.pref[key] === o[0] ? ' active' : '') + '" data-pref="' + key + '" data-val="' + o[0] + '">' + o[1] + '</button>';
    }).join('') + '</div>';
  }
  function osStatus(msg, err) { var m = $('#os-status'); if (m) { m.textContent = msg; m.className = 'msg' + (err ? ' err' : ''); } }

  $('#settings').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.getAttribute('data-pref')) {
      var pk = b.getAttribute('data-pref'), pv = b.getAttribute('data-val');
      S.pref[pk] = pv; savePref();
      renderSettings(); focusEl($('#settings [data-pref="' + pk + '"][data-val="' + pv + '"]'));
      return;
    }
    if (b.id === 'btn-kx') { kxStart(); return; }
    if (b.id === 'btn-pm') { $('#pm-box').innerHTML = pmHtml(); return; }
    if (b.id === 'btn-yt') {
      S.yt.key = $('#in-yt-key').value.trim(); saveYt();
      var ys = $('#yt-status');
      if (!S.yt.key) { ys.textContent = 'Anahtar silindi.'; ys.className = 'msg'; return; }
      ys.textContent = 'Deneniyor…'; ys.className = 'msg';
      ytChannelId('@tagesschau').then(function () { ys.textContent = 'Anahtar çalışıyor.'; ys.className = 'msg'; })
        .catch(function (err) { ys.textContent = err.message; ys.className = 'msg err'; });
      return;
    }
    if (b.id === 'btn-os') {
      S.os.key = $('#in-os-key').value.trim();
      S.os.user = $('#in-os-user').value.trim();
      S.os.pass = $('#in-os-pass').value;
      S.os.token = ''; S.os.base = '';
      saveOs();
      if (!S.os.key) { osStatus('Anahtar silindi. Altyazı indirme kapalı.'); return; }
      osStatus('Deneniyor…');
      var test = S.os.user && S.os.pass
        ? osLogin().then(function (d) {
            var u = (d && d.user) || {};
            return 'Giriş başarılı.' + (u.allowed_downloads ? ' Günlük indirme hakkın: ' + u.allowed_downloads + '.' : '');
          })
        : osReq('GET', OS_API + '/subtitles?' + osParams({ imdb_id: 111161, languages: 'tr' })).then(function () {
            return 'Anahtar çalışıyor. Hesap bilgisi girmeden de indirebilirsin, ancak günlük hakkın daha düşük olur.';
          });
      test.then(function (m) { osStatus(m); }).catch(function (err) { osStatus(err.message, true); });
      return;
    }
    if (b.getAttribute('data-fmt')) {
      S.fmt = b.getAttribute('data-fmt'); store.set('fmt', S.fmt);
      renderSettings(); focusEl($('#settings [data-fmt="' + S.fmt + '"]'));
      toast('Canlı yayın biçimi: ' + S.fmt);
    } else if (b.id === 'btn-omdb') {
      var key = $('#in-omdb').value.trim();
      if (!key) { S.omdbKey = ''; store.set('omdbKey', ''); toast('OMDb anahtarı kaldırıldı. Sağlayıcı puanları gösterilecek.'); return; }
      toast('Anahtar deneniyor…');
      var prev = S.omdbKey; S.omdbKey = key; omdbStopped = false;
      omdb({ i: 'tt0111161' }).then(function (r) {
        store.set('omdbKey', key);
        toast(r ? 'Anahtar çalışıyor. Filmler ve Diziler’de gezindikçe IMDb puanları gelecek.' : 'Anahtar kaydedildi.');
      }).catch(function (e) {
        if (e.message !== 'stop') toast('OMDb’ye ulaşılamadı: ' + e.message);
        S.omdbKey = prev; omdbStopped = false;
      });
    } else if (b.id === 'btn-imdb-clear') {
      S.imdb = {}; store.set('imdb', S.imdb); renderSettings(); focusEl($('#btn-imdb-clear'));
      toast('Kayıtlı IMDb puanları silindi.');
    } else if (b.id === 'btn-refresh') {
      S.cache = {}; S.searchAll = null; toast('Listeler bir sonraki açılışta sunucudan yeniden alınacak.');
    } else if (b.id === 'btn-logout') {
      store.set('acc', null); S.acc = null; S.cache = {}; S.info = null;
      $('#in-pass').value = '';
      showScreen('login'); loginMsg(''); focusEl($('#in-server'));
    }
  });

  /* ---------------- Oynatıcı ---------------- */
  var video = $('#video'), hls = null, osdTimer, saveTimer = 0, retries = 0;
  // layer: null (izleme) | 'bar' (alt çubuk) | 'menu' (ses/altyazı) | 'guide' (listeler)
  var P = { layer: null, menu: null, menuFrom: null, barBtn: 'guide', audioApplied: false, subsApplied: false, autoTried: false, started: false };

  function startPlayback(list, idx, type, ctx) {
    S.returnFocus = document.activeElement;
    S.play = { list: list, idx: idx, type: type, ctx: ctx || null };
    P.layer = null;
    showScreen('player');
    loadCurrent();
  }

  // Oynatıcıdan çıkmadan başka bir içeriğe geç (listeler paneli)
  function switchPlayback(list, idx, type, ctx) {
    savePos(true);
    S.play = { list: list, idx: idx, type: type, ctx: ctx || null };
    loadCurrent();
  }

  function stopVideo() {
    if (hls) { try { hls.destroy(); } catch (e) {} hls = null; }
    try { video.pause(); } catch (e) {}
    video.removeAttribute('src');
    try { video.load(); } catch (e) {}
  }

  function posKey() { var p = S.play, it = p.list[p.idx]; return p.type + '|' + (p.type === 'episode' ? it.id : it.stream_id); }

  function savePos(force) {
    if (!S.play || S.play.type === 'live' || !video.duration || !isFinite(video.duration)) return;
    var now = Date.now();
    if (!force && now - saveTimer < 10000) return;
    saveTimer = now;
    var t = video.currentTime, k = posKey();
    if (t > 30 && t < video.duration - 90) S.pos[k] = Math.floor(t); else delete S.pos[k];
    store.set('pos', S.pos);
  }

  function epLabel(ep) {
    var s = ep._season != null ? ep._season : ep.season;
    return (s ? s + '. sezon, ' : '') + (ep.episode_num ? ep.episode_num + '. bölüm' : '');
  }

  function loadCurrent() {
    var p = S.play, it = p.list[p.idx], url = streamUrl(p.type, it);
    pmOpenStart(it.name || it.title || '');
    if (AV.ctx && !avGet()) avDetach();
    stopVideo();
    clearSub();
    retries = 0;
    P.audioApplied = P.subsApplied = P.autoTried = P.started = false;
    P.nextOff = false; nextUpHide();
    $('#pausemark').classList.add('hidden');
    $('#spinner').classList.remove('hidden');
    $('#osd-title').textContent = (p.type === 'live' && it.num ? it.num + '   ' : '') + (it.name || it.title || '');
    if (p.type === 'live') $('#osd-sub').textContent = 'Canlı';
    else if (p.type === 'episode') $('#osd-sub').textContent = (p.ctx && p.ctx.name ? p.ctx.name + ', ' : '') + epLabel(it);
    else $('#osd-sub').textContent = 'Film';
    $('#osd-epg').innerHTML = '';
    if (p.type === 'vod') {
      var rt = ratingOf('vod', it);
      if (rt.v) $('#osd-sub').textContent += '     ' + (rt.imdb ? 'IMDb ' : '★ ') + rt.v.toFixed(1);
    }
    $('#osd-progress').classList.toggle('hidden', p.type === 'live');
    $('#osd-hint').textContent = p.type === 'live'
      ? 'OK: kanal listesi     CH / P: kanal     Yukarı / aşağı / sol / sağ: menü     Yeşil: sesli ara     Sarı: görüntü     Geri: listeler'
      : p.type === 'episode'
        ? 'OK: duraklat / devam     Sol / sağ: 10 sn     Yukarı / aşağı: menü (Sonraki bölüm, Bölümler)     Mavi: bölümler     Yeşil: sesli ara     Geri: listeler'
        : 'OK: duraklat / devam     Sol / sağ: 10 sn     Yukarı / aşağı: menü     Yeşil: sesli ara     Sarı: görüntü     Geri: listeler';
    $('#osd-bar').style.width = '0';
    $('#osd-time').textContent = '';
    renderBar();

    var isHls = /\.m3u8$/.test(url);
    var nativeHls = !!video.canPlayType('application/vnd.apple.mpegurl');
    if (isHls && !nativeHls && window.Hls && Hls.isSupported()) {
      hls = new Hls({ enableWorker: true, maxBufferLength: 30 });
      hls.on(Hls.Events.ERROR, function (ev, d) {
        if (!d.fatal) return;
        if (retries++ < 3 && d.type === Hls.ErrorTypes.NETWORK_ERROR) { hls.startLoad(); return; }
        if (retries < 4 && d.type === Hls.ErrorTypes.MEDIA_ERROR) { hls.recoverMediaError(); return; }
        playError();
      });
      hls.on(Hls.Events.AUDIO_TRACKS_UPDATED, function () { setTimeout(applyTrackPrefs, 200); });
      hls.on(Hls.Events.SUBTITLE_TRACKS_UPDATED, function () { setTimeout(applyTrackPrefs, 200); });
      hls.loadSource(url);
      hls.attachMedia(video);
    } else {
      video.src = url;
    }
    var pr = video.play();
    if (pr && pr.catch) pr.catch(noop);
    showOsd();
    if (p.type === 'live') loadEpg(it);
    avApply(true);
  }

  function playError() {
    $('#spinner').classList.add('hidden');
    var hint = S.play && S.play.type === 'live'
      ? ' Ayarlar’dan canlı yayın biçimini değiştirmeyi dene.'
      : ' Dosya biçimi bu cihazda desteklenmiyor olabilir.';
    toast('Yayın açılamadı.' + hint);
  }

  // Video öğesinin olayları (ses kaydırma kurtarmasında öğe yenilenirse tekrar bağlanır)
  function wireVideo() {
    video.addEventListener('error', function () { if (S.play && currentScreen() === 'player') playError(); });
    video.addEventListener('waiting', function () { $('#spinner').classList.remove('hidden'); });
    video.addEventListener('playing', function () {
      $('#spinner').classList.add('hidden');
      if (!P.started && S.play) {
        P.started = true;
        applyTrackPrefs();
        setTimeout(function () { applyTrackPrefs(); autoSubs(); }, 1500);
      }
    });
    video.addEventListener('resize', applyZoom);
    video.addEventListener('pause', pauseUi);
    video.addEventListener('play', pauseUi);
    video.addEventListener('playing', pauseUi);
    video.addEventListener('playing', pmOpenDone);
    video.addEventListener('playing', function () { if (!zapPend) $('#zapbox').classList.add('hidden'); });
    video.addEventListener('error', function () { if (!zapPend) $('#zapbox').classList.add('hidden'); });
    video.addEventListener('loadedmetadata', function () {
      applyZoom();
      setTimeout(applyTrackPrefs, 500);
      if (!S.play || S.play.type === 'live') return;
      var saved = P.resumeAt || S.pos[posKey()];
      P.resumeAt = 0;
      if (saved && saved < video.duration - 60) { video.currentTime = saved; toast('Kaldığın yerden devam: ' + dur(saved)); }
    });
    if (video.audioTracks && video.audioTracks.addEventListener) {
      video.audioTracks.addEventListener('addtrack', function () { setTimeout(applyTrackPrefs, 300); });
    }
    if (video.textTracks && video.textTracks.addEventListener) {
      video.textTracks.addEventListener('addtrack', function () { setTimeout(applyTrackPrefs, 300); });
    }
    video.addEventListener('timeupdate', function () {
      if (!S.play || S.play.type === 'live') return;
      var d = video.duration;
      if (d && isFinite(d)) {
        $('#osd-bar').style.width = (video.currentTime / d * 100) + '%';
        $('#osd-time').textContent = dur(video.currentTime) + ' / ' + dur(d);
        nextUpTick(d - video.currentTime);
      }
      savePos(false);
    });
    video.addEventListener('ended', function () {
      if (!S.play) return;
      delete S.pos[posKey()]; store.set('pos', S.pos);
      if (hasNextEp()) playNextEp();
      else closePlayer();
    });
  }
  wireVideo();

  function loadEpg(it) {
    api('get_short_epg', { stream_id: it.stream_id, limit: 2 }).then(function (d) {
      if (!S.play || S.play.list[S.play.idx] !== it) return;
      var l = (d && d.epg_listings) || [];
      $('#osd-epg').innerHTML = l.slice(0, 2).map(function (e, i) {
        var t = e.start_timestamp ? hhmm(+e.start_timestamp) + '  ' : '';
        return '<div' + (i === 0 ? ' class="now"' : '') + '>' + esc(t + b64(e.title)) + '</div>';
      }).join('');
    }).catch(noop);
  }

  function showOsd() {
    $('#osd').classList.remove('off');
    clearTimeout(osdTimer);
    osdTimer = setTimeout(function () { if (!video.paused && !P.layer) $('#osd').classList.add('off'); }, 5000);
  }

  function togglePause() {
    if (video.paused) { var p = video.play(); if (p && p.catch) p.catch(noop); } else video.pause();
    showOsd();
  }
  // Duraklatma durumu: ortada işaret, alt çubukta düğme yazısı
  function pauseUi() {
    var paused = !!(S.play && S.play.type !== 'live' && video.paused && P.started);
    $('#pausemark').classList.toggle('hidden', !paused);
    var b = $('#pbar .pbtn[data-act="pause"]');
    if (b) b.textContent = paused ? '▶  Devam' : '❚❚  Duraklat';
  }
  // Magic Remote imleciyle görüntüye tıklama: film / dizide duraklat-devam, kanalda listeleri aç
  $('#player').addEventListener('click', function (e) {
    if (!S.play || P.layer || M.on || e.target.closest('#pbar, #pmenu, #guide, #pfind, #nextup')) return;
    if (S.play.type === 'live') openGuide(); else togglePause();
  });

  function seek(sec) {
    if (!video.duration || !isFinite(video.duration)) return;
    video.currentTime = Math.max(0, Math.min(video.duration - 1, video.currentTime + sec));
    showOsd();
  }

  // Kanal değiştirme: ad hemen görünür, yayın tuşa basmayı bırakınca açılır. Arka arkaya basınca
  // sağlayıcıya her kanal için ayrı bağlantı gitmez (tek bağlantı izni olan hesaplarda geçişi çok hızlandırır)
  // Kanal değiştirme. Bazı TV'ler tam ekran video oynarken zamanlayıcıları bir sonraki tuşa kadar bekletiyor:
  // geçiş zamanlayıcıya bağlı olursa kanal ilk basışta değişmez, bir sonraki tuşta (ses tuşu bile) değişir.
  // Bu yüzden ilk basış kanalı hemen açar; hızlı art arda basışlar tuş bırakılınca (keyup) tek seferde açılır.
  var zapT = 0, zapPend = false, zapLast = 0, zapDue = 0;
  function zap(d) {
    var p = S.play, n = p.list.length;
    p.idx = (p.idx + d + n) % n;
    var it = p.list[p.idx], box = $('#zapbox');
    box.innerHTML = '<b>' + esc(String(it.num || p.idx + 1)) + '</b><span>' + esc(it.name || it.title || '') + '</span>';
    box.classList.remove('hidden');
    var now = Date.now();
    if (!zapPend && now - zapLast > 700) { zapLast = now; loadCurrent(); return; }
    zapPend = true;
    clearTimeout(zapT);
    zapDue = now + 350;
    zapT = setTimeout(zapFlush, 350);
  }
  function zapFlush() {
    clearTimeout(zapT); zapT = 0;
    if (!zapPend) return;
    if (zapDue) PM.timerLate.push(Math.max(0, Date.now() - zapDue));
    if (PM.timerLate.length > 10) PM.timerLate.shift();
    zapPend = false; zapDue = 0;
    zapLast = Date.now();
    if (S.play && S.play.type === 'live') loadCurrent();
  }
  // Kanal tuşu bırakılınca bekleyen geçişi hemen yap (zamanlayıcıyı beklemeden)
  document.addEventListener('keyup', function (e) {
    var k = e.keyCode;
    if ((k === 427 || k === 428 || k === 33 || k === 34) && zapPend && currentScreen() === 'player') { zapDue = 0; zapFlush(); }
  });

  function hideLayers() {
    $('#pmenu').classList.add('hidden');
    $('#guide').classList.add('hidden');
    $('#player').classList.remove('guide-open');
    $('#pfind').classList.add('hidden');
    stopListen();
    P.layer = null; P.menu = null;
  }

  function closePlayer() {
    clearTimeout(zapT); zapT = 0; zapPend = false; $('#zapbox').classList.add('hidden');
    if (M.on) stopMulti(false);
    savePos(true);
    stopVideo();
    clearSub();
    hideLayers();
    nextUpHide();
    $('#spinner').classList.add('hidden');
    var p = S.play;
    S.play = null;
    showScreen('main');
    var target = S.returnFocus && document.body.contains(S.returnFocus) ? S.returnFocus : null;
    // Ana listeden açılan kanal/bölümde son izlenene odaklan
    if (p && p.type === 'live' && p.list === S.list) {
      while (S.rendered <= p.idx && S.rendered < S.list.length) renderMore();
      target = $('#items .item[data-i="' + p.idx + '"]') || target;
    }
    if (p && p.type === 'episode' && S.seriesView) {
      var lastEp = p.list[p.idx], ss = lastEp && String(lastEp._season);
      showSeason(ss && S.seriesView.all[ss] ? ss : S.seriesView.season);
      var ei = S.seriesView.eps.indexOf(lastEp);
      target = (ei >= 0 && $('#items .item[data-i="' + ei + '"]')) || target;
    }
    focusEl(target || $('#items .item') || $('.rail-item.active'));
  }

  /* ---------------- Diziler: sonraki bölüm ve bölüm seçici ---------------- */
  function hasNextEp() { return !!(S.play && S.play.type === 'episode' && S.play.idx < S.play.list.length - 1); }
  function epShort(ep) {
    var s = ep._season != null ? ep._season : ep.season;
    return (s ? s + '. sezon ' : '') + (ep.episode_num ? ep.episode_num + '. bölüm' : '');
  }
  function playNextEp() {
    if (!hasNextEp()) { toast('Bu dizinin son bölümü.'); return; }
    savePos(true);
    S.play.idx++;
    hideLayers();
    loadCurrent();
    toast('Sonraki bölüm: ' + epShort(S.play.list[S.play.idx]));
  }

  // Bölüm bitmeye yakın (son 45 sn) sağ altta "Sonraki bölüm" kartı
  function nextUpTick(left) {
    var show = hasNextEp() && !P.nextOff && left > 0 && left <= 45 && !M.on;
    if (!show) { nextUpHide(); return; }
    var el = $('#nextup'), nx = S.play.list[S.play.idx + 1];
    if (el.classList.contains('hidden')) {
      el.innerHTML = '<div class="nu-k">Sonraki bölüm</div><div class="nu-t">' + esc(epShort(nx) + (nx.title ? '   ' + nx.title : '')) + '</div>' +
        '<div class="nu-c"></div><div class="nu-h">OK: şimdi geç     Geri: kapat</div>';
      el.classList.remove('hidden');
    }
    el.querySelector('.nu-c').textContent = Math.ceil(left) + ' sn içinde başlıyor';
  }
  function nextUpHide() { var el = $('#nextup'); if (el) el.classList.add('hidden'); }
  function nextUpVisible() { var el = $('#nextup'); return el && !el.classList.contains('hidden'); }

  function openEpisodesMenu(season) {
    var p = S.play;
    if (!p || p.type !== 'episode') return;
    var list = p.list, cur = list[p.idx], seasons = [];
    list.forEach(function (ep) { var s = String(ep._season != null ? ep._season : ep.season || ''); if (seasons.indexOf(s) < 0) seasons.push(s); });
    if (season == null) season = String(cur._season != null ? cur._season : cur.season || '');
    var si = Math.max(0, seasons.indexOf(season));
    season = seasons[si];
    var items = [];
    if (seasons.length > 1) items.push({
      label: function () { return season ? season + '. sezon' : 'Sezon'; },
      sub: 'Sol / sağ: sezon değiştir',
      adjust: function (d) { var n = Math.max(0, Math.min(seasons.length - 1, si + d)); if (n !== si) openEpisodesMenu(seasons[n]); },
      act: noop
    });
    var focusIdx = null;
    list.forEach(function (ep, i) {
      if (String(ep._season != null ? ep._season : ep.season || '') !== season) return;
      var d = ep.info && (ep.info.duration || (ep.info.duration_secs ? dur(ep.info.duration_secs) : ''));
      var now = i === p.idx, half = S.pos['episode|' + ep.id];
      if (now) focusIdx = items.length;
      items.push({
        label: (ep.episode_num ? ep.episode_num + '. bölüm' : 'Bölüm') + (ep.title ? '   ' + cleanEpTitle(ep.title, p.ctx) : ''),
        sub: now ? 'Şu an izleniyor' : [d, half ? 'yarıda kaldı (' + dur(half) + ')' : ''].filter(Boolean).join('   '),
        active: now,
        act: function () {
          if (i === p.idx) { closeAll(); return; }
          savePos(true); p.idx = i; closeAll(); loadCurrent();
        }
      });
    });
    var title = (p.ctx && p.ctx.name ? p.ctx.name : 'Bölümler');
    // Sezon değişince odak sezon satırında kalsın
    var fi = P.menu && P.menu.title === title && P.layer === 'menu' && seasons.length > 1 ? 0 : focusIdx;
    openMenu(title, items, hasNextEp() ? 'Sonraki bölüm: ' + epShort(list[p.idx + 1]) : 'Bu dizinin son bölümündesin.', fi);
  }
  // "Dizi Adı - S01E02 - Bölüm adı" gibi başlıklardan dizi adını ayıkla
  function cleanEpTitle(t, ctx) {
    var x = String(t || '');
    if (ctx && ctx.name && x.toLowerCase().indexOf(String(ctx.name).toLowerCase()) === 0) x = x.slice(String(ctx.name).length);
    return x.replace(/^[\s\-–:|]+/, '') || String(t);
  }

  /* ---------------- Görüntü boyutu: orijinal, doldur, uzat, sinematik, yakınlaştır ---------------- */
  var ZOOMS = [
    { id: 'fit', label: 'Orijinal', sub: 'Görüntünün tamamı, oranı korunur' },
    { id: 'fill', label: 'Ekranı doldur', sub: 'Siyah boşluklar gider, kenarlardan biraz kırpılır' },
    { id: 'cinema', label: 'Sinematik (21:9)', sub: 'Geniş ekran filmlerdeki üst ve alt siyah bantları kaldırır' },
    { id: 'stretch', label: 'Uzat', sub: 'Ekrana tam yayar, oran bozulabilir' },
    { id: 'z115', label: 'Yakınlaştır %115', sub: '' },
    { id: 'z130', label: 'Yakınlaştır %130', sub: '' },
    { id: 'narrow', label: '4:3', sub: 'Eski, dar yayınlar için' }
  ];
  var ZOOM_CYCLE = ['fit', 'fill', 'cinema', 'stretch'];
  function zoomLabel(id) { for (var i = 0; i < ZOOMS.length; i++) if (ZOOMS[i].id === id) return ZOOMS[i].label; return 'Orijinal'; }

  function applyZoom() {
    var m = S.pref.zoom || 'fit', v = video;
    if (!v) return;
    if (m === 'fit') { v.classList.remove('vz'); return; }
    var W = window.innerWidth || 1920, H = window.innerHeight || 1080, sa = W / H;
    var va = v.videoWidth && v.videoHeight ? v.videoWidth / v.videoHeight : 16 / 9;
    var w = 100, h = 100, fit = 'contain';
    if (m === 'fill') { if (va > sa) w = va / sa * 100; else h = sa / va * 100; }
    else if (m === 'cinema') { w = h = 133.3; }
    else if (m === 'z115') { w = h = 115; }
    else if (m === 'z130') { w = h = 130; }
    else if (m === 'stretch') { fit = 'fill'; }
    else if (m === 'narrow') { w = (4 / 3) / sa * 100; fit = 'fill'; }
    v.style.setProperty('--vzw', w + '%');
    v.style.setProperty('--vzh', h + '%');
    v.style.setProperty('--vzl', (100 - w) / 2 + '%');
    v.style.setProperty('--vzt', (100 - h) / 2 + '%');
    v.style.setProperty('--vzf', fit);
    v.classList.add('vz');
  }
  window.addEventListener('resize', applyZoom);

  function setZoom(id, quiet) {
    S.pref.zoom = id; savePref(); applyZoom();
    if (!quiet) toast('Görüntü: ' + zoomLabel(id));
  }
  function cycleZoom() {
    var i = ZOOM_CYCLE.indexOf(S.pref.zoom || 'fit');
    setZoom(ZOOM_CYCLE[(i + 1) % ZOOM_CYCLE.length]);
    showOsd();
  }
  function openZoomMenu() {
    var cur = S.pref.zoom || 'fit';
    openMenu('Görüntü boyutu', ZOOMS.map(function (z) {
      return { label: z.label, sub: z.sub, active: z.id === cur, act: function () { setZoom(z.id, true); openZoomMenu(); } };
    }), 'Sarı tuş: Orijinal, Doldur, Sinematik ve Uzat arasında hızlı geçiş.');
  }

  /* ---------------- Oynatıcıda sesli arama (yeşil tuş) ---------------- */
  var PF = { res: null, busy: 0 };

  function openPlayerFind(autoListen) {
    if (M.on) { toast('Çoklu ekranda sesli arama yok. Önce çoklu ekrandan çık.'); return; }
    hideLayers();
    P.layer = 'find';
    var el = $('#pfind');
    if (!el.innerHTML) {
      el.innerHTML =
        '<h3>Sesli arama</h3>' +
        '<div class="find-bar">' +
          '<button id="pf-mic" class="f btn primary find-mic"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span>Konuş</span></button>' +
          '<button class="f chip find-lang" data-lang="tr">Türkçe</button>' +
          '<button class="f chip find-lang" data-lang="en">English</button>' +
        '</div>' +
        '<input id="pf-q" class="f" type="search" placeholder="Kanal, film ya da dizi adı" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">' +
        '<p id="pf-status" class="find-status"></p>' +
        '<div id="pf-altbox"></div>' +
        '<div id="pf-res" data-zone="pfres"></div>' +
        '<div class="g-hint">Yeşil: tekrar dinle     Geri: kapat</div>';
      $('#pf-q').addEventListener('keydown', function (e) {
        if (e.keyCode === 13) { e.preventDefault(); pfRun(this.value); }
      });
      autoSearch($('#pf-q'), function (v) { pfRun(v, null, true); });
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        if (b.id === 'pf-mic') { pfListen(); return; }
        if (b.classList.contains('find-lang')) { F.lang = b.getAttribute('data-lang'); store.set('findLang', F.lang); findLangUi(); var q = $('#pf-q').value; if (q) pfRun(q); return; }
        if (b.classList.contains('pfalt')) { $('#pf-q').value = b.getAttribute('data-q'); pfRun(b.getAttribute('data-q')); return; }
        if (b.classList.contains('pfitem')) pfPick(b);
      });
    }
    el.classList.remove('hidden');
    findLangUi();
    showOsd();
    focusEl($('#pf-mic'));
    if (autoListen) pfListen(); else pfStatus(SR ? 'Konuş’a bas ve kanal, film ya da dizi adını söyle.' : noMicText(''));
  }

  function pfStatus(t) { var s = $('#pf-status'); if (s) s.textContent = t || ''; }

  function pfListen() {
    if (F.rec) { stopListen(); return; }
    listen({
      onState: function (on) { micUi('pf-mic', on); if (on) pfStatus('Dinliyorum (' + langName2() + ')…'); },
      onText: function (t) { $('#pf-q').value = t; },
      onFinal: function (t, alts) { pfRun(t, alts); },
      onFail: function (code) { pfStatus(noMicText(code)); if (code !== 'no-speech') kbVoice($('#pf-q')); }
    });
  }

  function pfRun(q, alts, keep) {
    stopListen();
    q = String(q || '').trim();
    if (!q) { pfStatus('Bir ad söyle ya da yaz.'); return; }
    var job = ++PF.busy;
    pfStatus('“' + q + '” aranıyor…');
    $('#pf-altbox').innerHTML = altChips(alts, 'pfalt');
    $('#pf-res').innerHTML = '';
    findSearch(q, alts).then(function (r) {
      if (job !== PF.busy || P.layer !== 'find') return;
      PF.res = r.res;
      var html = '';
      FIND_SECS.forEach(function (x) {
        var arr = r.res[x[0]].slice(0, 15);
        if (!arr.length) return;
        html += '<div class="pf-h">' + x[1] + '</div>' + arr.map(function (it, i) {
          var img = x[0] === 'series' ? it.cover : it.stream_icon;
          return '<button class="f grow pfitem" data-sec="' + x[0] + '" data-i="' + i + '">' +
            (img ? '<img class="pf-img" src="' + esc(img) + '" onerror="this.style.visibility=\'hidden\'">' : '<span class="pf-img"></span>') +
            '<span class="name">' + esc(it.name) + '</span></button>';
        }).join('');
      });
      $('#pf-res').innerHTML = html || '<p class="empty">“' + esc(q) + '” için sonuç yok.</p>';
      pfStatus(r.total ? '“' + q + '” için ' + r.total + ' sonuç' : '');
      var first = $('#pf-res .pfitem');
      if (first && !keep) focusEl(first);
    });
  }

  function pfPick(b) {
    var sec = b.getAttribute('data-sec'), it = PF.res && PF.res[sec][+b.getAttribute('data-i')];
    if (!it) return;
    closeAll();
    if (sec === 'live') {
      loadList('live', '*').then(function (all) {
        var i = all.indexOf(it);
        if (i < 0) switchPlayback([it], 0, 'live'); else switchPlayback(all, i, 'live');
      });
    } else if (sec === 'vod') {
      switchPlayback([it], 0, 'vod');
    } else {
      closePlayer();
      var sp = openSection('series');
      if (sp && sp.then) sp.then(function () { openSeries(it, null); }); else openSeries(it, null);
    }
  }

  /* ---------------- Alt çubuk ve katmanlar ---------------- */
  function renderBar() {
    var live = S.play && S.play.type === 'live';
    var btns = [['guide', live ? 'Kanal listesi' : 'Listeler'], ['audio', 'Ses'], ['subs', 'Altyazı']];
    if (!live) btns.unshift(['pause', video.paused && P.started ? '▶  Devam' : '❚❚  Duraklat']);
    if (S.play && S.play.type === 'episode') {
      btns.unshift(['eps', 'Bölümler']);
      if (hasNextEp()) btns.unshift(['next', 'Sonraki bölüm ▶']);
    }
    if (live) btns.push(['multi', 'Çoklu ekran']); else btns.push(['avsync', 'Ses senkronu']);
    btns.push(['zoom', 'Görüntü'], ['find', 'Sesli ara']);
    $('#pbar').innerHTML = btns.map(function (b) {
      return '<button class="f pbtn" data-act="' + b[0] + '">' + b[1] + '</button>';
    }).join('');
  }
  $('#pbar').addEventListener('click', function (e) {
    var b = e.target.closest('.pbtn');
    if (!b || !S.play) return;
    var a = P.barBtn = b.getAttribute('data-act');
    if (a === 'pause') { togglePause(); return; }
    if (a === 'guide') openGuide(); else if (a === 'audio') openAudioMenu(); else if (a === 'multi') openMultiMenu(); else if (a === 'avsync') openAudioMenu(true); else if (a === 'zoom') openZoomMenu(); else if (a === 'next') playNextEp(); else if (a === 'eps') openEpisodesMenu(); else if (a === 'find') openPlayerFind(true); else openSubsMenu();
  });

  function openBar() {
    P.layer = 'bar';
    showOsd();
    focusEl($('#pbar .pbtn[data-act="' + P.barBtn + '"]') || $('#pbar .pbtn'));
  }

  function closeAll() {
    hideLayers();
    var a = document.activeElement;
    if (a && a.blur) a.blur();
    showOsd();
  }

  // Geri tuşu: menüden alt çubuğa, alt çubuktan izlemeye döner
  function closeLayer() {
    if (P.layer === 'menu' && P.menuFrom === 'bar') {
      $('#pmenu').classList.add('hidden'); P.menu = null;
      openBar();
      return;
    }
    closeAll();
  }

  function openMenu(title, items, note, focusIdx) {
    if (P.layer !== 'menu') P.menuFrom = P.layer;
    if (P.layer === 'guide') { $('#guide').classList.add('hidden'); $('#player').classList.remove('guide-open'); }
    P.layer = 'menu';
    P.menu = { title: title, items: items, note: note || '' };
    $('#pmenu').classList.remove('hidden');
    renderMenu(focusIdx);
    showOsd();
  }

  function renderMenu(focusIdx) {
    var m = P.menu;
    $('#pmenu-title').textContent = m.title;
    $('#pmenu-list').innerHTML = m.items.map(function (it, i) {
      var label = typeof it.label === 'function' ? it.label() : it.label;
      return '<button class="f pm-item' + (it.active ? ' on' : '') + (it.adjust ? ' adj' : '') + '" data-i="' + i + '">' +
        '<span class="pm-label">' + esc(label) + '</span>' + (it.sub ? '<span class="pm-sub">' + esc(it.sub) + '</span>' : '') + '</button>';
    }).join('');
    $('#pmenu-note').textContent = m.note;
    $('#pmenu-note').classList.toggle('hidden', !m.note);
    var target = focusIdx == null ? null : $('#pmenu-list .pm-item[data-i="' + focusIdx + '"]');
    focusEl(target || $('#pmenu-list .pm-item.on') || $('#pmenu-list .pm-item'));
  }

  $('#pmenu-list').addEventListener('click', function (e) {
    var b = e.target.closest('.pm-item');
    if (!b || !P.menu) return;
    var it = P.menu.items[+b.getAttribute('data-i')];
    if (it && it.act) it.act();
  });

  function menuAdjust(dir) {
    var el = document.activeElement;
    if (!P.menu || !el || !el.classList.contains('pm-item')) return false;
    var i = +el.getAttribute('data-i'), it = P.menu.items[i];
    if (!it || !it.adjust) return false;
    it.adjust(dir);
    renderMenu(i);
    return true;
  }

  /* ---------------- Ses gecikmesi (ses-görüntü senkronu) ---------------- */
  // Web Audio DelayNode ile ses, görüntüye göre 0–5 sn geciktirilir. Tarayıcı teknolojisi sesi
  // görüntünün önüne alamaz (oynatıcı ikisini birlikte çözer), bu yüzden yalnızca pozitif değer var.
  var AV = { ctx: null, src: null, delay: null, an: null, el: null, broken: false, timer: 0, ok: false };
  var AV_MAX = 5;

  function avKey() {
    var p = S.play;
    if (!p || p.type === 'live') return '';
    if (p.type === 'episode' && p.ctx && p.ctx.name) return 'series|' + p.ctx.name;
    return posKey();
  }
  function avGet() { var k = avKey(); return k ? (+S.avd[k] || 0) : 0; }
  function avLabel(d) { return (d > 0 ? '−' : '') + d.toFixed(1).replace('.', ',') + ' sn'; }

  function avEnsure() {
    if (AV.broken) return false;
    if (AV.ctx && AV.el === video) return true;
    try {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) { AV.broken = true; return false; }
      AV.ctx = AV.ctx || new C();
      AV.src = AV.ctx.createMediaElementSource(video);
      AV.delay = AV.ctx.createDelay(AV_MAX + 0.5);
      AV.an = AV.ctx.createAnalyser();
      AV.an.fftSize = 1024;
      AV.src.connect(AV.delay);
      AV.delay.connect(AV.ctx.destination);
      AV.src.connect(AV.an);
      AV.el = video;
      AV.ok = false;
      return true;
    } catch (e) { AV.broken = true; return false; }
  }

  function avApply(fromLoad) {
    var d = avGet();
    if (!d && !AV.ctx) return;
    if (d && !avEnsure()) { if (!fromLoad) toast('Bu TV’de ses kaydırma desteklenmiyor.'); return; }
    if (!AV.ctx || AV.el !== video) return;
    if (AV.ctx.state === 'suspended' && AV.ctx.resume) { try { AV.ctx.resume(); } catch (e) {} }
    try { AV.delay.delayTime.value = d; } catch (e) {}
    if (d && !AV.ok) avCheck();
  }

  // Sağlayıcı sunucusu Web Audio'ya izin vermezse ses tamamen susar; bunu algılayıp oynatıcıyı kurtar
  function avCheck() {
    clearInterval(AV.timer);
    var flat = 0, buf = new Uint8Array(AV.an.fftSize);
    AV.timer = setInterval(function () {
      if (!S.play || AV.el !== video) { clearInterval(AV.timer); return; }
      if (video.paused || video.muted || !video.volume || video.readyState < 3) return;
      AV.an.getByteTimeDomainData(buf);
      for (var i = 0; i < buf.length; i++) if (buf[i] !== 128) { AV.ok = true; clearInterval(AV.timer); return; }
      if (++flat >= 24) { clearInterval(AV.timer); avRescue(); }
    }, 500);
  }

  // Web Audio bağlantısını tamamen kaldır: video öğesi yenilenir, ses yeniden doğrudan TV oynatıcısından çıkar
  function avDetach() {
    clearInterval(AV.timer);
    try { AV.src.disconnect(); } catch (e) {}
    try { if (AV.ctx && AV.ctx.close) AV.ctx.close(); } catch (e) {}
    AV.ctx = AV.src = AV.delay = AV.an = AV.el = null;
    stopVideo();
    var nv = video.cloneNode(false);
    nv.removeAttribute('src');
    video.parentNode.replaceChild(nv, video);
    video = nv;
    wireVideo();
  }

  function avReload() {
    var t = video.currentTime || 0;
    avDetach();
    if (S.play) { P.resumeAt = t > 5 ? t : 0; loadCurrent(); }
  }

  function avRescue() {
    AV.broken = true;
    avReload();
    toast('Bu sağlayıcıda ses kaydırma çalışmıyor, ses normale döndürüldü.');
  }

  function avSet(v) {
    var k = avKey(); if (!k) return;
    v = Math.round(Math.max(0, Math.min(AV_MAX, v)) * 10) / 10;
    if (v) S.avd[k] = v; else delete S.avd[k];
    store.set('avd', S.avd);
    if (!v && AV.ctx) { avReload(); return; }
    avApply(false);
  }

  function avMenuItem() {
    return {
      label: function () { return 'Ses gecikmesi: ' + avLabel(avGet()); },
      sub: 'Sol: sesi 0,1 sn geri al     Sağ: ileri al     OK: sıfırla',
      adjust: function (d) {
        if (d > 0 && avGet() <= 0) { toast('Ses en ileride. Uygulama sesi görüntünün önüne alamaz.'); return; }
        avSet(avGet() - d * 0.1);
      },
      act: function () { avSet(0); renderMenu(P.menu.items.length - 1); toast('Ses gecikmesi sıfırlandı'); }
    };
  }

  /* ---------------- Ses ve gömülü altyazı kanalları ---------------- */
  var LANGS = {
    tr: 'Türkçe', tur: 'Türkçe', en: 'İngilizce', eng: 'İngilizce', de: 'Almanca', ger: 'Almanca', deu: 'Almanca',
    fr: 'Fransızca', fre: 'Fransızca', fra: 'Fransızca', es: 'İspanyolca', spa: 'İspanyolca', it: 'İtalyanca', ita: 'İtalyanca',
    ja: 'Japonca', jpn: 'Japonca', zh: 'Çince', chi: 'Çince', zho: 'Çince', ko: 'Korece', kor: 'Korece',
    ru: 'Rusça', rus: 'Rusça', ar: 'Arapça', ara: 'Arapça', pt: 'Portekizce', por: 'Portekizce',
    nl: 'Felemenkçe', dut: 'Felemenkçe', nld: 'Felemenkçe', pl: 'Lehçe', pol: 'Lehçe', hi: 'Hintçe', hin: 'Hintçe'
  };
  function langName(code) {
    var c = String(code || '').toLowerCase().split(/[-_]/)[0];
    return LANGS[c] || (c && c !== 'und' ? c.toUpperCase() : '');
  }
  function isTurkish(t) {
    var s = (String(t.lang || '') + ' ' + String(t.label || '')).toLowerCase();
    return /(^|[^a-z])(tr|tur)([^a-z]|$)|turk|türk/.test(s);
  }
  function trackLabel(t, i, kind) {
    var n = langName(t.lang), l = t.label && t.label !== t.lang ? String(t.label) : '';
    if (!n) return l || kind + ' ' + (i + 1);
    return l && l.toLowerCase().indexOf(n.toLowerCase()) < 0 ? n + ' (' + l + ')' : n;
  }

  function audioTracks() {
    var out = [];
    if (hls && hls.audioTracks && hls.audioTracks.length) {
      hls.audioTracks.forEach(function (t, i) {
        out.push({ lang: t.lang, label: t.name, active: hls.audioTrack === i, select: function () { hls.audioTrack = i; } });
      });
    } else if (video.audioTracks && video.audioTracks.length) {
      var at = video.audioTracks;
      for (var i = 0; i < at.length; i++) (function (i) {
        out.push({ lang: at[i].language, label: at[i].label, active: at[i].enabled, select: function () {
          for (var j = 0; j < at.length; j++) at[j].enabled = j === i;
        } });
      })(i);
    }
    return out;
  }

  function textTracksList() {
    var out = [];
    if (hls && hls.subtitleTracks && hls.subtitleTracks.length) {
      hls.subtitleTracks.forEach(function (t, i) {
        out.push({ lang: t.lang, label: t.name, active: hls.subtitleTrack === i, select: function () { hls.subtitleDisplay = true; hls.subtitleTrack = i; } });
      });
      return out;
    }
    var tt = video.textTracks || [];
    for (var i = 0; i < tt.length; i++) (function (t) {
      if (t.kind !== 'subtitles' && t.kind !== 'captions') return;
      out.push({ lang: t.language, label: t.label, active: t.mode === 'showing', select: function () { disableTextTracks(); t.mode = 'showing'; } });
    })(tt[i]);
    return out;
  }

  function disableTextTracks() {
    if (hls && hls.subtitleTracks && hls.subtitleTracks.length) hls.subtitleTrack = -1;
    var tt = video.textTracks || [];
    for (var i = 0; i < tt.length; i++) if (tt[i].kind === 'subtitles' || tt[i].kind === 'captions') tt[i].mode = 'disabled';
  }

  // Ayarlardaki tercihe göre Türkçe ses ve dosyadaki Türkçe altyazıyı seç
  function applyTrackPrefs() {
    if (!S.play) return;
    if (S.pref.audio === 'tr' && !P.audioApplied) {
      var at = audioTracks();
      if (at.some(function (t) { return t.active && isTurkish(t); })) P.audioApplied = true;
      else for (var i = 0; i < at.length; i++) {
        if (isTurkish(at[i])) { at[i].select(); P.audioApplied = true; toast('Türkçe ses seçildi'); break; }
      }
    }
    if (S.pref.subs === 'off' || P.subsApplied || S.sub) return;
    var tt = textTracksList();
    for (var j = 0; j < tt.length; j++) {
      if (isTurkish(tt[j])) { P.subsApplied = true; if (!tt[j].active) tt[j].select(); return; }
    }
  }

  function openAudioMenu(focusDelay) {
    var tr = audioTracks(), vodish = S.play.type !== 'live', items, note = '';
    if (tr.length < 2) {
      items = [{ label: tr.length ? trackLabel(tr[0], 0, 'Ses') : 'Varsayılan ses', active: true, act: closeLayer }];
      if (!vodish) note = 'Bu yayında seçilebilecek başka ses yok ya da TV, dosyadaki ses kanallarını uygulamaya bildirmiyor. ' +
        'Türkçe dublajlı sürümler çoğu sağlayıcıda ayrı bir film olarak, adında "TR" ya da "Dublaj" geçen kategorilerde bulunur.';
    } else {
      items = tr.map(function (t, i) {
        return {
          label: trackLabel(t, i, 'Ses'), sub: isTurkish(t) ? 'Türkçe dublaj' : '', active: t.active,
          act: function () { t.select(); P.audioApplied = true; toast('Ses: ' + trackLabel(t, i, 'Ses')); closeAll(); }
        };
      });
    }
    if (vodish) {
      items.push(avMenuItem());
      note = 'Ses görüntüden önce geliyorsa (dudaklar kıpırdamadan ses duyuluyorsa) sol tuşla sesi geri al. ' +
        'Ayar bu film ya da dizi için hatırlanır.';
    }
    openMenu('Ses', items, note, focusDelay ? items.length - 1 : null);
  }

  var SIZES = ['s', 'm', 'l'], SIZE_LABEL = { s: 'Küçük', m: 'Orta', l: 'Büyük' };

  function openSubsMenu() {
    var vodish = S.play.type !== 'live';
    var tracks = textTracksList();
    var items = [{
      label: 'Kapalı', active: !S.sub && !tracks.some(function (t) { return t.active; }),
      act: function () { clearSub(); disableTextTracks(); P.subsApplied = P.autoTried = true; toast('Altyazı kapatıldı'); closeAll(); }
    }];
    tracks.forEach(function (t, i) {
      items.push({
        label: trackLabel(t, i, 'Altyazı'), sub: 'Dosyanın içindeki altyazı', active: t.active && !S.sub,
        act: function () { clearSub(); t.select(); P.subsApplied = P.autoTried = true; toast('Altyazı: ' + trackLabel(t, i, 'Altyazı')); closeAll(); }
      });
    });
    var saved = vodish && subCacheGet(posKey());
    if (S.sub) items.push({ label: S.sub.name, sub: 'İndirilen altyazı', active: true, act: closeAll });
    else if (saved) items.push({ label: saved.n, sub: 'Daha önce indirildi', act: function () { P.autoTried = true; useSub(saved.t, saved.n); closeAll(); } });
    if (vodish) {
      items.push({
        label: 'Türkçe altyazı ara ve indir',
        sub: S.os.key ? 'OpenSubtitles' : 'Önce Ayarlar’a OpenSubtitles API anahtarını yaz',
        act: function () { searchSubsMenu('tr'); }
      });
    }
    if (S.sub) {
      items.push({
        label: function () { return 'Zamanlama: ' + (S.sub.offset > 0 ? '+' : '') + S.sub.offset.toFixed(1).replace('.', ',') + ' sn'; },
        sub: 'Altyazı erken geliyorsa sağa, geç geliyorsa sola bas',
        adjust: function (d) { S.sub.offset = Math.round((S.sub.offset + d * 0.5) * 10) / 10; S.sub.lastHtml = null; tickSub(); }
      });
    }
    items.push({
      label: function () { return 'Yazı boyutu: ' + SIZE_LABEL[S.pref.size]; },
      sub: 'Sol / sağ ile değiştir',
      adjust: function (d) { var i = SIZES.indexOf(S.pref.size) + d; S.pref.size = SIZES[Math.max(0, Math.min(2, i))]; savePref(); applySubSize(); }
    });
    openMenu('Altyazı', items, vodish ? '' : 'Canlı yayınlarda yalnızca yayının içindeki altyazılar kullanılabilir.');
  }

  /* ---------------- İndirilen altyazı (SRT / VTT) ---------------- */
  var subTimer = null;

  function subTime(s) {
    var m = String(s).trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{1,2})(?:[,.](\d{1,3}))?/);
    if (!m) return NaN;
    return (+m[1] || 0) * 3600 + (+m[2]) * 60 + (+m[3]) + (m[4] ? +((m[4] + '00').slice(0, 3)) / 1000 : 0);
  }
  function cueHtml(lines) {
    var t = lines.join('\n').replace(/\{\\[^}]*\}/g, '').replace(/<(?!\/?[ibu]>)[^>]*>/gi, '');
    t = esc(t).replace(/&lt;(\/?[ibu])&gt;/gi, '<$1>');
    return t.replace(/\n/g, '<br>');
  }
  function parseSubs(text) {
    var blocks = String(text || '').replace(/^﻿/, '').replace(/\r\n?/g, '\n').split(/\n\s*\n/), cues = [];
    blocks.forEach(function (b) {
      var lines = b.split('\n'), k = -1;
      for (var i = 0; i < lines.length; i++) if (lines[i].indexOf('-->') >= 0) { k = i; break; }
      if (k < 0) return;
      var p = lines[k].split('-->'), s = subTime(p[0]), e = subTime(p[1]);
      var body = lines.slice(k + 1).filter(function (l) { return l.trim() !== ''; });
      if (isNaN(s) || isNaN(e) || !body.length) return;
      cues.push({ s: s, e: e, h: cueHtml(body) });
    });
    return cues.sort(function (a, b) { return a.s - b.s; });
  }

  function useSub(text, name) {
    disableTextTracks();
    S.sub = { name: name, cues: parseSubs(text), offset: 0, lastHtml: null };
    applySubSize();
    $('#subs').classList.remove('hidden');
    clearInterval(subTimer);
    subTimer = setInterval(tickSub, 150);
    tickSub();
  }
  function clearSub() {
    clearInterval(subTimer); subTimer = null;
    S.sub = null;
    $('#subs').innerHTML = '';
    $('#subs').classList.add('hidden');
  }
  function tickSub() {
    var s = S.sub;
    if (!s) return;
    var t = video.currentTime - s.offset, c = s.cues, lo = 0, hi = c.length - 1, idx = -1;
    while (lo <= hi) { var mid = (lo + hi) >> 1; if (c[mid].s <= t) { idx = mid; lo = mid + 1; } else hi = mid - 1; }
    var html = '';
    for (var i = idx; i >= 0 && i > idx - 4; i--) if (c[i].e > t) html = c[i].h + (html ? '<br>' + html : '');
    if (html !== s.lastHtml) { s.lastHtml = html; $('#subs').innerHTML = html ? '<span>' + html + '</span>' : ''; }
  }
  function applySubSize() { $('#subs').setAttribute('data-size', S.pref.size); }

  // İndirilen altyazılar TV'de saklanır; aynı içerik tekrar açılınca indirme hakkı harcanmaz
  function subCacheGet(k) { var c = store.get('subs', {}); return c[k] || null; }
  function subCacheSet(k, t, n) {
    var c = store.get('subs', {});
    c[k] = { t: t, n: n, at: Date.now() };
    Object.keys(c).sort(function (a, b) { return c[b].at - c[a].at; }).slice(12).forEach(function (x) { delete c[x]; });
    store.set('subs', c);
  }

  /* ---------------- OpenSubtitles ---------------- */
  var OS_API = window.XTV_OS || 'https://api.opensubtitles.com/api/v1';

  function osReq(method, url, body, auth) {
    return new Promise(function (resolve, reject) {
      var x = new XMLHttpRequest();
      x.open(method, url, true);
      x.timeout = 30000;
      x.setRequestHeader('Api-Key', S.os.key);
      x.setRequestHeader('X-User-Agent', 'XtreamTV v1.1.0');
      x.setRequestHeader('Accept', 'application/json');
      if (body) x.setRequestHeader('Content-Type', 'application/json');
      if (auth && S.os.token) x.setRequestHeader('Authorization', 'Bearer ' + S.os.token);
      x.onload = function () {
        var d = null;
        try { d = JSON.parse(x.responseText); } catch (e) {}
        if (x.status >= 200 && x.status < 300) { resolve(d || {}); return; }
        var msg = (d && (d.message || (d.errors && d.errors.join(' ')))) || '';
        var err = new Error(osError(x.status, msg));
        err.status = x.status;
        reject(err);
      };
      x.onerror = function () { reject(new Error('OpenSubtitles’a ulaşılamadı. İnternet bağlantısını kontrol et.')); };
      x.ontimeout = function () { reject(new Error('OpenSubtitles yanıt vermedi.')); };
      x.send(body ? JSON.stringify(body) : null);
    });
  }

  function osError(status, msg) {
    var tail = msg ? ' (' + msg + ')' : '';
    if (status === 401 || status === 403) return 'OpenSubtitles anahtarı ya da hesap bilgileri kabul edilmedi.' + tail;
    if (status === 406 || (/download/i.test(msg) && /limit|allowed|quota/i.test(msg))) return 'Bugünkü altyazı indirme hakkın doldu.' + tail;
    if (status === 429) return 'Çok sık istek gönderildi, biraz bekleyip tekrar dene.';
    return 'OpenSubtitles hata döndürdü (' + status + ')' + (msg ? ': ' + msg : '.');
  }

  function osParams(o) {
    return Object.keys(o).filter(function (k) { return o[k] !== '' && o[k] != null && o[k] !== 0; }).sort()
      .map(function (k) { return k + '=' + enc(String(o[k]).toLowerCase()); }).join('&');
  }

  function osLogin() {
    return osReq('POST', OS_API + '/login', { username: S.os.user, password: S.os.pass }).then(function (d) {
      S.os.token = d.token || '';
      S.os.base = d.base_url || '';
      saveOs();
      return d;
    });
  }

  function osDownloadBase() {
    if (!S.os.base || window.XTV_OS) return OS_API;
    return 'https://' + S.os.base.replace(/^https?:\/\//, '').replace(/\/+$/, '').replace(/\/api\/v1$/, '') + '/api/v1';
  }

  function fetchText(url) {
    return new Promise(function (resolve, reject) {
      var x = new XMLHttpRequest(), useBuf = typeof TextDecoder !== 'undefined';
      x.open('GET', url, true);
      x.timeout = 30000;
      if (useBuf) x.responseType = 'arraybuffer';
      x.onload = function () {
        if (x.status < 200 || x.status >= 300) { reject(new Error('Altyazı dosyası indirilemedi (' + x.status + ').')); return; }
        if (!useBuf) { resolve(x.responseText); return; }
        var buf = new Uint8Array(x.response);
        // Türkçe altyazılar bazen eski Windows-1254 kodlamasıyla gelir
        try { resolve(new TextDecoder('utf-8', { fatal: true }).decode(buf)); }
        catch (e) {
          try { resolve(new TextDecoder('windows-1254').decode(buf)); }
          catch (e2) { resolve(new TextDecoder('utf-8').decode(buf)); }
        }
      };
      x.onerror = function () { reject(new Error('Altyazı dosyası indirilemedi.')); };
      x.ontimeout = x.onerror;
      x.send();
    });
  }

  function osDownload(fileId) {
    var ready = S.os.user && S.os.pass && !S.os.token ? osLogin() : Promise.resolve();
    function go() { return osReq('POST', osDownloadBase() + '/download', { file_id: fileId, sub_format: 'srt' }, true); }
    return ready.then(go).catch(function (e) {
      if (e.status === 401 && S.os.user && S.os.pass) { S.os.token = ''; return osLogin().then(go); }
      throw e;
    }).then(function (d) {
      if (!d.link) throw new Error(osError(406, d.message || ''));
      return fetchText(d.link).then(function (txt) { return { text: txt, name: d.file_name || 'Altyazı', remaining: d.remaining }; });
    });
  }

  function numId(v) { var n = parseInt(v, 10); return n > 0 ? n : 0; }
  function imdbNum(v) { var m = String(v || '').match(/(?:tt)?0*(\d{3,})/); return m ? +m[1] : 0; }
  function extend(a, b) { for (var k in b) a[k] = b[k]; return a; }

  // Sağlayıcıdan TMDB / IMDb kimliği ve orijinal adı al; altyazı bunlarla daha doğru bulunur
  function subMeta() {
    var p = S.play, it = p.list[p.idx];
    if (p.type === 'vod') {
      return cached('vodinfo|' + it.stream_id, function () { return api('get_vod_info', { vod_id: it.stream_id }); })
        .catch(function () { return {}; })
        .then(function (d) {
          var info = (d && d.info) || {}, md = (d && d.movie_data) || {};
          return {
            type: 'movie', tmdb: numId(info.tmdb_id || info.tmdb), imdb: imdbNum(info.imdb_id || info.imdb_url),
            query: cleanTitle(info.o_name || info.original_name || md.name || it.name), year: yearOf(it, info)
          };
        });
    }
    var ctx = p.ctx || {}, info = ctx.info || {};
    return Promise.resolve({
      type: 'episode', tmdb: numId(info.tmdb_id || info.tmdb), imdb: imdbNum(info.imdb_id),
      query: cleanTitle(info.o_name || info.original_name || ctx.name || ''),
      season: +(it._season != null ? it._season : it.season) || 0, episode: +it.episode_num || 0
    });
  }

  function osSearch(meta, lang) {
    var base = { languages: lang, type: meta.type }, tries = [];
    if (meta.type === 'movie') {
      if (meta.tmdb) tries.push({ tmdb_id: meta.tmdb });
      if (meta.imdb) tries.push({ imdb_id: meta.imdb });
      if (meta.query) tries.push({ query: meta.query, year: meta.year });
      if (meta.query && meta.year) tries.push({ query: meta.query });
    } else {
      var se = { season_number: meta.season, episode_number: meta.episode };
      if (meta.tmdb) tries.push(extend({ parent_tmdb_id: meta.tmdb }, se));
      if (meta.imdb) tries.push(extend({ parent_imdb_id: meta.imdb }, se));
      if (meta.query) tries.push(extend({ query: meta.query }, se));
    }
    if (!tries.length) return Promise.reject(new Error('İçeriğin adı bulunamadı, altyazı aranamıyor.'));
    var i = 0;
    function next() {
      if (i >= tries.length) return Promise.resolve([]);
      var q = extend(extend({}, base), tries[i++]);
      return osReq('GET', OS_API + '/subtitles?' + osParams(q)).then(function (d) {
        var list = (d && d.data) || [];
        return list.length ? list : next();
      });
    }
    return next().then(function (list) {
      return list.map(function (x) {
        var a = x.attributes || {}, f = (a.files || [])[0];
        if (!f) return null;
        return {
          id: f.file_id, name: a.release || f.file_name || 'Altyazı', lang: a.language, dl: +a.download_count || 0,
          mt: a.machine_translated || a.ai_translated ? 1 : 0, hi: !!a.hearing_impaired, trusted: a.from_trusted ? 1 : 0
        };
      }).filter(Boolean).sort(function (a, b) {
        return (a.mt - b.mt) || (b.trusted - a.trusted) || (b.dl - a.dl);
      }).slice(0, 20);
    });
  }

  function fmtCount(n) { return n >= 1000 ? (Math.round(n / 100) / 10).toString().replace('.', ',') + ' bin' : String(n); }

  function searchSubsMenu(lang) {
    if (!S.os.key) { toast('Önce Ayarlar > Altyazı indirme bölümüne OpenSubtitles API anahtarını yaz.'); return; }
    var key = posKey(), langLabel = lang === 'tr' ? 'Türkçe' : 'İngilizce';
    openMenu(langLabel + ' altyazı', [{ label: 'Aranıyor…', act: noop }]);
    subMeta().then(function (m) { return osSearch(m, lang); }).then(function (res) {
      if (!S.play || posKey() !== key || P.layer !== 'menu') return;
      var items = res.map(function (r) {
        var sub = langName(r.lang) + ', ' + fmtCount(r.dl) + ' indirme' + (r.mt ? ', makine çevirisi' : '') + (r.hi ? ', işitme engelliler için' : '');
        return { label: r.name, sub: sub, act: function () { downloadSub(r.id, r.name, false); } };
      });
      if (!items.length) {
        items.push({ label: langLabel + ' altyazı bulunamadı', act: closeLayer });
        if (lang === 'tr') items.push({ label: 'İngilizce altyazı ara', act: function () { searchSubsMenu('en'); } });
      }
      openMenu(langLabel + ' altyazılar', items, items.length && res.length
        ? 'Sürüm adı izlediğin dosyaya ne kadar yakınsa zamanlama o kadar iyi tutar. Kayarsa Altyazı menüsündeki Zamanlama ayarıyla düzeltebilirsin.' : '');
    }).catch(function (e) {
      if (P.layer === 'menu') openMenu('Altyazı', [{ label: 'Tamam', act: closeLayer }], e.message);
    });
  }

  function downloadSub(fileId, label, silent) {
    var key = posKey();
    if (!silent) openMenu('Altyazı', [{ label: 'İndiriliyor…', act: noop }]);
    return osDownload(fileId).then(function (r) {
      if (!S.play || posKey() !== key) return;
      if (!parseSubs(r.text).length) throw new Error('İndirilen dosyada okunabilir altyazı yok. Listeden başka bir altyazı seç.');
      subCacheSet(key, r.text, label || r.name);
      useSub(r.text, label || r.name);
      P.autoTried = true;
      toast('Altyazı yüklendi' + (r.remaining != null ? '. Bugün kalan indirme hakkı: ' + r.remaining : ''));
      if (!silent && P.layer === 'menu') closeAll();
    }).catch(function (e) {
      if (silent || P.layer !== 'menu') { toast(e.message); return; }
      openMenu('Altyazı', [{ label: 'Tamam', act: closeLayer }], e.message);
    });
  }

  // Film/bölüm başlayınca: kayıtlı altyazıyı aç, yoksa ayara göre Türkçe altyazıyı kendiliğinden indir
  function autoSubs() {
    if (!S.play || S.play.type === 'live' || P.autoTried || S.pref.subs === 'off' || S.sub) return;
    P.autoTried = true;
    var saved = subCacheGet(posKey());
    if (saved) { useSub(saved.t, saved.n); return; }
    if (P.subsApplied || S.pref.subs !== 'auto' || !S.os.key) return;
    var key = posKey();
    subMeta().then(function (m) { return osSearch(m, 'tr'); }).then(function (res) {
      if (!S.play || posKey() !== key || S.sub || P.subsApplied) return;
      if (!res.length) { toast('Bu içerik için Türkçe altyazı bulunamadı.'); return; }
      toast('Türkçe altyazı indiriliyor…');
      return downloadSub(res[0].id, res[0].name, true);
    }).catch(function (e) { toast(e.message); });
  }

  /* ---------------- Oynatırken listeler paneli ---------------- */
  var G = { sec: 'live', catId: '*', lastCat: {}, list: [], rendered: 0, series: null, epgTimer: null };
  var GBATCH = 100, epgCache = {};

  function openGuide() {
    var t = S.play.type;
    P.layer = 'guide';
    $('#pmenu').classList.add('hidden');
    $('#guide').classList.remove('hidden');
    $('#player').classList.add('guide-open');
    showOsd();
    $('#g-tabs .gtab[data-sec="yt"]').classList.toggle('hidden', !M.on);
    var at = M.on && M.tiles[M.active];
    guideSection(at && at.kind === 'yt' ? 'yt' : t === 'live' ? 'live' : t === 'vod' ? 'vod' : 'series', 'playing');
  }

  function guideSection(sec, focusMode) {
    G.sec = sec; G.series = null;
    var tabs = document.querySelectorAll('#g-tabs .gtab');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('active', tabs[i].getAttribute('data-sec') === sec);
    $('#g-cats').innerHTML = '<p class="empty">Yükleniyor…</p>';
    $('#g-items').innerHTML = '';
    $('#g-info').textContent = '';
    if (sec === 'yt') { ytCats(focusMode); return; }
    cached('cats|' + sec, function () { return api(CAT_ACTION[sec]); }).then(function (cats) {
      if (G.sec !== sec || P.layer !== 'guide') return;
      var list = [{ category_id: 'fav', category_name: 'Favoriler' }, { category_id: '*', category_name: 'Tümü' }].concat(Array.isArray(cats) ? cats : []);
      $('#g-cats').innerHTML = list.map(function (c) {
        return '<button class="f gcat" data-cat="' + esc(c.category_id) + '">' + esc(c.category_name) + '</button>';
      }).join('');
      guideCat(G.lastCat[sec] || S.lastCat[sec] || '*', focusMode);
    }).catch(function (e) { $('#g-cats').innerHTML = '<p class="empty">' + esc(e.message) + '</p>'; });
  }

  function playingIndex(arr, sec) {
    if (!S.play || (sec === 'live') !== (S.play.type === 'live') || (sec === 'vod') !== (S.play.type === 'vod') || sec === 'series') return -1;
    var cur = String(idOf(sec, S.play.list[S.play.idx]));
    for (var i = 0; i < arr.length; i++) if (String(idOf(sec, arr[i])) === cur) return i;
    return -1;
  }

  // focusMode: 'playing' (izlenene odaklan), 'items' (ilk öğe), sayı (o sıradaki öğe) ya da boş (odak kategoride kalır)
  function guideCat(catId, focusMode) {
    var sec = G.sec;
    G.catId = catId; G.lastCat[sec] = catId; G.series = null;
    var btns = document.querySelectorAll('#g-cats .gcat'), activeBtn = null;
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-cat') === String(catId);
      btns[i].classList.toggle('active', on);
      if (on) { activeBtn = btns[i]; S.zoneFocus.gcats = btns[i]; }
    }
    S.zoneFocus.gitems = null;
    $('#g-items').innerHTML = '<p class="empty">Yükleniyor…</p>';
    loadList(sec, catId).then(function (arr) {
      if (G.sec !== sec || G.catId !== catId || P.layer !== 'guide' || G.series) return;
      arr = Array.isArray(arr) ? arr : [];
      if (catId === 'fav') arr = arr.filter(function (it) { return S.favs[sec].indexOf(String(idOf(sec, it))) >= 0; });
      G.list = arr; G.rendered = 0;
      $('#g-items').innerHTML = '';
      if (!arr.length) {
        $('#g-items').innerHTML = '<p class="empty">' + (catId === 'fav' ? 'Bu bölümde favori yok. Bir öğenin üzerindeyken kırmızı tuşa bas.' : 'Bu kategoride içerik yok.') + '</p>';
        if (focusMode != null) focusEl(activeBtn);
        return;
      }
      var target = typeof focusMode === 'number' ? focusMode : focusMode === 'playing' ? Math.max(playingIndex(arr, sec), 0) : 0;
      target = Math.min(target, arr.length - 1);
      guideRender(target);
      if (focusMode != null) focusEl($('#g-items .grow[data-i="' + target + '"]'));
    }).catch(function (e) { $('#g-items').innerHTML = '<p class="empty">' + esc(e.message) + '</p>'; });
  }

  function guideRow(sec, it, i) {
    var playing = playingIndex([it], sec) === 0;
    var meta = '';
    if (sec !== 'live') { var r = ratingOf(sec, it); if (r.v) meta = (r.imdb ? 'IMDb ' : '★ ') + r.v.toFixed(1); }
    return '<button class="f grow' + (playing ? ' playing' : '') + (isFav(sec, it) ? ' fav' : '') + '" data-i="' + i + '">' +
      (sec === 'live' ? '<span class="num">' + esc(it.num || i + 1) + '</span>' : '') +
      '<span class="name">' + esc(it.name) + '</span>' + (meta ? '<span class="meta">' + meta + '</span>' : '') + '</button>';
  }

  function guideRender(until) {
    var end = Math.min(G.list.length, Math.max(G.rendered + GBATCH, (until || 0) + 20)), html = '';
    for (var i = G.rendered; i < end; i++) html += guideRow(G.sec, G.list[i], i);
    $('#g-items').insertAdjacentHTML('beforeend', html);
    G.rendered = end;
  }

  function flattenEpisodes(d) {
    var eps = (d && d.episodes) || {}, out = [];
    Object.keys(eps).sort(function (a, b) { return a - b; }).forEach(function (s) {
      (eps[s] || []).forEach(function (ep) {
        if (ep._season == null) ep._season = ep.season != null && ep.season !== '' ? ep.season : s;
        out.push(ep);
      });
    });
    return out;
  }

  function guideOpenSeries(series, idx) {
    $('#g-items').innerHTML = '<p class="empty">Bölümler yükleniyor…</p>';
    $('#g-info').textContent = '';
    api('get_series_info', { series_id: series.series_id }).then(function (d) {
      if (P.layer !== 'guide' || G.sec !== 'series') return;
      var eps = flattenEpisodes(d);
      G.series = { name: series.name, info: (d && d.info) || {}, eps: eps, idx: idx };
      $('#g-items').innerHTML = '<button class="f grow back" data-back="1"><span class="name">‹ ' + esc(series.name) + '</span></button>' +
        (eps.length ? eps.map(function (ep, i) {
          return '<button class="f grow" data-i="' + i + '"><span class="name">' + esc(epLabel(ep) + '   ' + (ep.title || '')) + '</span></button>';
        }).join('') : '<p class="empty">Bu dizide bölüm bulunamadı.</p>');
      focusEl($('#g-items .grow[data-i="0"]') || $('#g-items .grow'));
    }).catch(function (e) { $('#g-items').innerHTML = '<p class="empty">' + esc(e.message) + '</p>'; });
  }

  $('#g-tabs').addEventListener('click', function (e) {
    var b = e.target.closest('.gtab');
    if (b && b.getAttribute('data-sec') === 'exit') { closePlayer(); return; }
    if (b && b.getAttribute('data-sec') === 'full') { closeAll(); return; }
    if (b) guideSection(b.getAttribute('data-sec'));
  });
  $('#g-cats').addEventListener('click', function (e) {
    var b = e.target.closest('.gcat');
    if (!b) return;
    if (G.sec === 'yt') ytCat(b.getAttribute('data-cat')); else guideCat(b.getAttribute('data-cat'));
  });
  $('#g-items').addEventListener('click', function (e) {
    var b = e.target.closest('.grow');
    if (!b) return;
    if (G.sec === 'yt') { ytOpen(G.list[+b.getAttribute('data-i')]); return; }
    if (b.getAttribute('data-back')) { guideCat(G.catId, G.series ? G.series.idx : 0); return; }
    var i = +b.getAttribute('data-i');
    if (G.series) {
      var ctx = { name: G.series.name, info: G.series.info }, eps = G.series.eps;
      closeAll(); switchPlayback(eps, i, 'episode', ctx);
      return;
    }
    if (G.sec === 'series') {
      if (M.on) { toast('Çoklu ekranda yalnızca canlı kanallar açılabilir. Önce Geri ile tek ekrana dön.'); return; }
      guideOpenSeries(G.list[i], i); return;
    }
    var list = G.list, type = G.sec === 'live' ? 'live' : 'vod';
    // Şu an oynayan öğe seçilirse yeniden açma, tam ekrana dön
    var curIt = S.play && S.play.list[S.play.idx];
    if (!M.on && curIt && S.play.type === type && list[i] && curIt.stream_id === list[i].stream_id) { closeAll(); return; }
    if (M.on) {
      if (type !== 'live') { toast('Çoklu ekranda yalnızca canlı kanallar açılabilir. Önce Geri ile tek ekrana dön.'); return; }
      closeAll(); tilePlay(M.tiles[M.active], list, i);
      return;
    }
    closeAll(); switchPlayback(list, i, type);
  });
  $('#g-items').addEventListener('scroll', function () {
    if (G.series || G.rendered >= G.list.length) return;
    if (this.scrollTop + this.clientHeight > this.scrollHeight - 600) guideRender();
  });
  $('#g-items').addEventListener('focusin', function (e) {
    if (G.sec === 'yt') return;
    var b = e.target.closest && e.target.closest('.grow');
    if (!b || G.series || b.getAttribute('data-back')) { $('#g-info').textContent = ''; return; }
    var i = +b.getAttribute('data-i');
    if (i > G.rendered - 15 && G.rendered < G.list.length) guideRender();
    guideInfo(G.list[i]);
  });

  // Kanal listesinde odaklanılan kanalın şu anki programı
  function guideInfo(it) {
    clearTimeout(G.epgTimer);
    $('#g-info').textContent = '';
    if (!it || G.sec !== 'live') return;
    var c = epgCache[it.stream_id];
    if (c && Date.now() - c.at < 300000) { $('#g-info').textContent = c.txt; return; }
    G.epgTimer = setTimeout(function () {
      api('get_short_epg', { stream_id: it.stream_id, limit: 1 }).then(function (d) {
        var e = ((d && d.epg_listings) || [])[0];
        var txt = e ? 'Şimdi: ' + (e.start_timestamp ? hhmm(+e.start_timestamp) + '  ' : '') + b64(e.title) : 'Program bilgisi yok';
        epgCache[it.stream_id] = { at: Date.now(), txt: txt };
        var f = document.activeElement;
        if (f && f.closest && f.closest('#g-items') && G.list[+f.getAttribute('data-i')] === it) $('#g-info').textContent = txt;
      }).catch(noop);
    }, 400);
  }

  $('#g-items').addEventListener('keydown', function (e) {
    if (e.target.id === 'yt-q' && e.keyCode === 13) { e.preventDefault(); e.stopPropagation(); ytRunSearch(); }
  });

  function guideToggleFav() {
    var el = document.activeElement;
    if (G.sec === 'yt') {
      if (!el || !el.classList.contains('grow')) return;
      var yit = G.list[+el.getAttribute('data-i')];
      if (!yit) return;
      el.classList.toggle('fav', ytToggleMine(yit));
      if (G.catId === 'mine') ytCat('mine', 'items');
      return;
    }
    if (!el || !el.classList.contains('grow') || G.series || el.getAttribute('data-back')) return;
    var sec = G.sec, it = G.list[+el.getAttribute('data-i')];
    if (!it) return;
    var id = String(idOf(sec, it)), arr = S.favs[sec], k = arr.indexOf(id);
    if (k >= 0) { arr.splice(k, 1); toast(it.name + ' favorilerden çıkarıldı'); }
    else { arr.push(id); toast(it.name + ' favorilere eklendi'); }
    el.classList.toggle('fav', k < 0);
    store.set('favs', S.favs);
  }

  /* ---------------- Çoklu ekran (aynı anda 2 ya da 4 kanal) ----------------
   * Her ekran ayrı bir bağlantı açar. Sağlayıcının izin verdiği bağlantı sayısı
   * ve TV'nin aynı anda çözebildiği video sayısı sınırı belirler. */
  var M = { on: false, n: 0, tiles: [], active: 0 };

  function maxConnections() { var u = (S.info && S.info.user_info) || {}; return +u.max_connections || 0; }

  function openMultiMenu() {
    var mc = maxConnections();
    var note = 'Her ekran ayrı bir yayın bağlantısı kullanır. ' +
      (mc ? 'Hesabın aynı anda ' + mc + ' bağlantıya izin veriyor' + (mc < 2 ? '; ikinci ekran büyük ihtimalle açılmaz, sağlayıcından bağlantı sayısını artırmasını istemen gerekir.' : '.') : '') +
      ' TV de aynı anda çözebileceği video sayısıyla sınırlıdır.';
    openMenu('Çoklu ekran', [
      { label: '2 ekran', sub: 'Yan yana', act: function () { closeAll(); startMulti(2); } },
      { label: '4 ekran', sub: '2 × 2', act: function () { closeAll(); startMulti(4); } }
    ], note + ' YouTube yayınları sağlayıcı bağlantısı kullanmaz: ekranlardan birinde OK ile panel açılınca YouTube sekmesinden seçebilirsin.');
  }

  function tileHtml(i) {
    return '<div class="tile" data-i="' + i + '"><video playsinline></video>' +
      '<div class="tile-empty">Kanal seçmek için OK</div><div class="tile-label"></div></div>';
  }

  function startMulti(n) {
    if (!S.play || S.play.type !== 'live') { toast('Çoklu ekran yalnızca canlı yayında kullanılabilir.'); return; }
    var first = { list: S.play.list, idx: S.play.idx };
    stopVideo(); clearSub();
    M.on = true; M.n = n; M.active = 0; M.tiles = [];
    var box = $('#multi');
    box.className = 'n' + n;
    var html = '';
    for (var i = 0; i < n; i++) html += tileHtml(i);
    box.innerHTML = html + '<div class="multi-hint">Yön tuşları: ekran seç     OK: kanal seç     CH + / −: kanal değiştir     Geri: tek ekran</div>';
    var els = box.querySelectorAll('.tile');
    for (var j = 0; j < n; j++) M.tiles.push({ el: els[j], video: els[j].querySelector('video'), hls: null, list: null, idx: -1, kind: 'iptv' });
    $('#player').classList.add('multi');
    tilePlay(M.tiles[0], first.list, first.idx);
    setActiveTile(n > 1 ? 1 : 0);
    var mc = maxConnections();
    if (mc && mc < n) toast('Hesabın aynı anda ' + mc + ' bağlantıya izin veriyor; bazı ekranlar açılmayabilir.');
    // Boş ekran için kanal seçimini hemen aç
    if (M.tiles[M.active].idx < 0 && M.tiles[M.active].kind !== 'yt') openGuide();
  }

  function tileStop(t) {
    var fr = t.el.querySelector('iframe');
    if (fr) fr.parentNode.removeChild(fr);
    t.el.classList.remove('yt');
    t.kind = 'iptv'; t.ytId = null;
    if (t.hls) { try { t.hls.destroy(); } catch (e) {} t.hls = null; }
    try { t.video.pause(); } catch (e) {}
    t.video.removeAttribute('src');
    try { t.video.load(); } catch (e) {}
  }

  function tilePlay(t, list, idx) {
    var it = list[idx];
    if (!it) return;
    tileStop(t);
    t.list = list; t.idx = idx;
    var url = streamUrl('live', it);
    var isHls = /\.m3u8$/.test(url), nativeHls = !!t.video.canPlayType('application/vnd.apple.mpegurl');
    if (isHls && !nativeHls && window.Hls && Hls.isSupported()) {
      t.hls = new Hls({ enableWorker: true, maxBufferLength: 20 });
      t.hls.loadSource(url); t.hls.attachMedia(t.video);
    } else {
      t.video.src = url;
    }
    t.video.muted = M.tiles.indexOf(t) !== M.active;
    t.el.classList.add('has');
    t.el.classList.remove('err');
    t.el.querySelector('.tile-label').textContent = (it.num ? it.num + '  ' : '') + it.name;
    t.video.onerror = function () { t.el.classList.add('err'); t.el.querySelector('.tile-empty').textContent = 'Açılamadı. Bağlantı sınırı ya da TV sınırı olabilir.'; };
    var pr = t.video.play();
    if (pr && pr.catch) pr.catch(noop);
    if (M.tiles.indexOf(t) === M.active) syncPlayToTile();
  }

  // Panel ve kanal değiştirme etkin ekranın kanalına göre çalışsın
  function syncPlayToTile() {
    var t = M.tiles[M.active];
    S.play = t && t.idx >= 0 ? { list: t.list, idx: t.idx, type: 'live' } : { list: [{}], idx: 0, type: 'live' };
  }

  function setActiveTile(i) {
    M.active = i;
    M.tiles.forEach(function (t, j) {
      t.el.classList.toggle('active', j === i);
      t.video.muted = j !== i;
      if (t.kind === 'yt') ytSend(t, j === i ? 'unmute' : 'mute');
    });
    syncPlayToTile();
  }

  function multiMove(dir) {
    var cols = 2, i = M.active, n = M.n;
    if (dir === 'left' && i % cols > 0) i--;
    else if (dir === 'right' && i % cols < cols - 1 && i + 1 < n) i++;
    else if (dir === 'up' && i - cols >= 0) i -= cols;
    else if (dir === 'down' && i + cols < n) i += cols;
    setActiveTile(i);
  }

  function multiZap(d) {
    var t = M.tiles[M.active];
    if (!t || t.idx < 0) return;
    var n = t.list.length;
    tilePlay(t, t.list, (t.idx + d + n) % n);
  }

  // Çoklu ekrandan çık: etkin ekrandaki kanal tam ekranda devam eder
  function stopMulti(keepActive) {
    // Tek ekrana etkin IPTV kanalı, o YouTube ise ilk IPTV kanalı geçer
    var t = M.tiles[M.active], keep = null;
    if (keepActive) {
      if (!(t && t.idx >= 0)) t = M.tiles.filter(function (x) { return x.idx >= 0; })[0];
      if (t) keep = { list: t.list, idx: t.idx };
    }
    M.tiles.forEach(tileStop);
    M.on = false; M.tiles = []; M.n = 0;
    $('#multi').innerHTML = '';
    $('#player').classList.remove('multi');
    if (keep) { S.play = { list: keep.list, idx: keep.idx, type: 'live' }; loadCurrent(); }
    else if (keepActive) closePlayer();
  }

  $('#multi').addEventListener('click', function (e) {
    var t = e.target.closest('.tile');
    if (!t || !M.on) return;
    var i = +t.getAttribute('data-i');
    if (i === M.active) openGuide(); else setActiveTile(i);
  });

  function multiKey(e, k) {
    var dir = { 37: 'left', 38: 'up', 39: 'right', 40: 'down' }[k];
    e.preventDefault();
    if (isBackKey(k, false)) { stopMulti(true); return; }
    if (dir) { multiMove(dir); return; }
    if (k === KEY.ENTER) { openGuide(); return; }
    if (k === KEY.CH_UP || k === KEY.PG_UP) { multiZap(1); return; }
    if (k === KEY.CH_DOWN || k === KEY.PG_DOWN) { multiZap(-1); return; }
    if (k === KEY.STOP) { stopMulti(false); closePlayer(); }
  }

  /* ---------------- YouTube (çoklu ekranda) ----------------
   * YouTube videoları GitHub Pages'teki yt.html üzerinden açılır; YouTube oynatıcısı
   * doğrudan uygulamanın içinden açıldığında çoğu zaman "yapılandırma hatası" veriyor.
   * Arama ve canlı yayın bulma YouTube Data API v3 anahtarıyla yapılır. */
  var YT_PAGE = window.XTV_YT_PAGE || 'https://fundigundi99-max.github.io/XtreamTV/yt.html';
  var YT_API = window.XTV_YT_API || 'https://www.googleapis.com/youtube/v3/';
  var YT_PRESETS = {
    tr: [
      { handle: '@haberturktv', title: 'Habertürk' }, { handle: '@NTV', title: 'NTV' },
      { handle: '@cnnturk', title: 'CNN Türk' }, { handle: '@trthaber', title: 'TRT Haber' },
      { handle: '@sozcutelevizyonu', title: 'Sözcü TV' }
    ],
    de: [
      { handle: '@tagesschau', title: 'tagesschau' }, { handle: '@WELTVideoTV', title: 'WELT' },
      { handle: '@DWDeutsch', title: 'DW Deutsch' }, { handle: '@ZDFheute', title: 'ZDFheute' }
    ]
  };
  var YT_CATS = [
    { id: 'search', name: 'Ara' }, { id: 'mine', name: 'Listem' },
    { id: 'tr', name: 'Türk haber kanalları' }, { id: 'de', name: 'Alman haber kanalları' }
  ];
  var ytLiveCache = {}, ytLastSearch = { q: '', items: [] };

  function htmlDecode(s) { var t = document.createElement('textarea'); t.innerHTML = s || ''; return t.value; }

  function ytGet(path, params) {
    if (!S.yt.key) return Promise.reject(new Error('Önce Ayarlar > YouTube bölümüne YouTube API anahtarını yaz.'));
    var u = YT_API + path + '?key=' + enc(S.yt.key);
    for (var k in params) if (params[k] !== '' && params[k] != null) u += '&' + k + '=' + enc(params[k]);
    return new Promise(function (resolve, reject) {
      var x = new XMLHttpRequest();
      x.open('GET', u, true);
      x.timeout = 20000;
      x.onload = function () {
        var d = null;
        try { d = JSON.parse(x.responseText); } catch (e) {}
        if (x.status >= 200 && x.status < 300 && d) { resolve(d); return; }
        var reason = d && d.error && d.error.errors && d.error.errors[0] && d.error.errors[0].reason;
        if (/quota/i.test(reason || '')) reject(new Error('YouTube API günlük kotası doldu. Yarın sıfırlanır.'));
        else if (x.status === 400 || x.status === 403) reject(new Error('YouTube API anahtarı kabul edilmedi. Anahtarı ve "YouTube Data API v3"ün açık olduğunu kontrol et.'));
        else reject(new Error('YouTube hata döndürdü (' + x.status + ').'));
      };
      x.onerror = function () { reject(new Error('YouTube’a ulaşılamadı.')); };
      x.ontimeout = x.onerror;
      x.send();
    });
  }

  function ytSearch(q) {
    return ytGet('search', { part: 'snippet', type: 'video', maxResults: 25, q: q }).then(function (d) {
      return (d.items || []).filter(function (x) { return x.id && x.id.videoId; }).map(function (x) {
        var sn = x.snippet || {};
        return { type: 'video', id: x.id.videoId, title: htmlDecode(sn.title), sub: htmlDecode(sn.channelTitle), live: sn.liveBroadcastContent === 'live' };
      });
    });
  }

  // Kanal adresinden (@handle) şu anki canlı yayını bul
  function ytChannelId(handle) {
    var map = store.get('ytch', {});
    if (map[handle]) return Promise.resolve(map[handle]);
    return ytGet('channels', { part: 'id', forHandle: handle }).then(function (d) {
      var id = d.items && d.items[0] && d.items[0].id;
      if (!id) throw new Error(handle + ' adlı kanal bulunamadı.');
      map[handle] = id; store.set('ytch', map);
      return id;
    });
  }
  function ytLiveVideo(item) {
    var c = ytLiveCache[item.handle];
    if (c && Date.now() - c.at < 600000) return Promise.resolve(c.id);
    return ytChannelId(item.handle).then(function (cid) {
      return ytGet('search', { part: 'id', channelId: cid, eventType: 'live', type: 'video', maxResults: 1 });
    }).then(function (d) {
      var v = d.items && d.items[0] && d.items[0].id && d.items[0].id.videoId;
      if (!v) throw new Error(item.title + ' şu an YouTube’da canlı yayında değil.');
      ytLiveCache[item.handle] = { id: v, at: Date.now() };
      return v;
    });
  }

  function ytInMine(it) {
    var k = it.type === 'channel' ? it.handle : it.id;
    for (var i = 0; i < S.yt.mine.length; i++) {
      var m = S.yt.mine[i];
      if ((m.type === 'channel' ? m.handle : m.id) === k) return i;
    }
    return -1;
  }

  function ytRow(it, i) {
    var meta = it.type === 'channel' ? 'canlı yayın' : it.live ? 'CANLI' : '';
    return '<button class="f grow' + (ytInMine(it) >= 0 ? ' fav' : '') + '" data-i="' + i + '"><span class="name">' + esc(it.title) +
      (it.sub ? '<small class="yt-sub">  ' + esc(it.sub) + '</small>' : '') + '</span>' + (meta ? '<span class="meta">' + meta + '</span>' : '') + '</button>';
  }

  function ytShow(items, focusMode, emptyMsg) {
    G.list = items; G.rendered = items.length;
    var head = G.catId === 'search'
      ? '<input id="yt-q" class="f" type="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="YouTube’da ara, sonra OK" value="' + esc(ytLastSearch.q) + '">'
      : '';
    $('#g-items').innerHTML = head + (items.length ? items.map(ytRow).join('') : '<p class="empty">' + esc(emptyMsg || '') + '</p>');
    if (focusMode === 'input' && $('#yt-q')) focusEl($('#yt-q'));
    else if (focusMode != null) focusEl($('#g-items .grow') || $('#yt-q'));
  }

  function ytCats(focusMode) {
    $('#g-cats').innerHTML = YT_CATS.map(function (c) {
      return '<button class="f gcat" data-cat="' + c.id + '">' + c.name + '</button>';
    }).join('');
    ytCat(G.lastCat.yt || 'search', focusMode);
  }

  function ytCat(id, focusMode) {
    G.catId = id; G.lastCat.yt = id; G.series = null;
    var btns = document.querySelectorAll('#g-cats .gcat');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-cat') === id;
      btns[i].classList.toggle('active', on);
      if (on) S.zoneFocus.gcats = btns[i];
    }
    S.zoneFocus.gitems = null;
    $('#g-info').textContent = S.yt.key ? '' : 'YouTube için Ayarlar’a YouTube API anahtarını yaz.';
    if (id === 'search') ytShow(ytLastSearch.items, focusMode === 'playing' ? 'input' : focusMode, ytLastSearch.q ? 'Sonuç yok.' : 'Aramak için yukarıdaki kutuya yaz ve OK’e bas.');
    else if (id === 'mine') ytShow(S.yt.mine.slice(), focusMode, 'Listen boş. Arama sonuçlarında ya da hazır kanallarda kırmızı tuşla (klavyede F) ekle.');
    else ytShow(YT_PRESETS[id].map(function (p) { return { type: 'channel', handle: p.handle, title: p.title, sub: p.handle }; }), focusMode, '');
  }

  function ytRunSearch() {
    var q = $('#yt-q') ? $('#yt-q').value.trim() : '';
    if (!q) return;
    ytLastSearch.q = q;
    $('#g-info').textContent = 'Aranıyor…';
    ytSearch(q).then(function (items) {
      ytLastSearch.items = items;
      if (P.layer === 'guide' && G.sec === 'yt' && G.catId === 'search') { ytShow(items, 'items', 'Sonuç yok.'); $('#g-info').textContent = items.length + ' sonuç'; }
    }).catch(function (e) { $('#g-info').textContent = e.message; });
  }

  function ytOpen(it) {
    var t = M.tiles[M.active];
    if (!t) return;
    if (it.type === 'video') { closeAll(); tileYoutube(t, it.id, it.title); return; }
    $('#g-info').textContent = it.title + ' canlı yayını aranıyor…';
    ytLiveVideo(it).then(function (vid) { closeAll(); tileYoutube(t, vid, it.title); })
      .catch(function (e) { $('#g-info').textContent = e.message; toast(e.message); });
  }

  function ytToggleMine(it) {
    var k = ytInMine(it);
    if (k >= 0) { S.yt.mine.splice(k, 1); toast(it.title + ' listenden çıkarıldı'); }
    else { S.yt.mine.push(it); toast(it.title + ' listene eklendi'); }
    saveYt();
    return k < 0;
  }

  function saveYt() { store.set('yt', S.yt); }

  function tileYoutube(t, videoId, title) {
    tileStop(t);
    var i = M.tiles.indexOf(t);
    t.kind = 'yt'; t.ytId = videoId; t.list = null; t.idx = -1;
    var src = YT_PAGE + '?v=' + enc(videoId) + '&mute=' + (i === M.active ? 0 : 1) + '&id=' + i;
    t.el.insertAdjacentHTML('afterbegin', '<iframe class="tile-yt" tabindex="-1" allow="autoplay; encrypted-media" src="' + esc(src) + '"></iframe>');
    t.el.classList.add('has', 'yt');
    t.el.classList.remove('err');
    t.el.querySelector('.tile-label').textContent = 'YouTube  ' + title;
    if (i === M.active) syncPlayToTile();
  }

  function ytSend(t, cmd) {
    var f = t.el.querySelector('iframe');
    if (f && f.contentWindow) { try { f.contentWindow.postMessage({ cmd: cmd }, '*'); } catch (e) {} }
  }

  // yt.html'den gelen hata mesajları
  window.addEventListener('message', function (e) {
    var m = e.data || {};
    if (m.xtv !== 'yt' || m.type !== 'error' || !M.on) return;
    var t = M.tiles[+m.id];
    if (!t || t.kind !== 'yt') return;
    var code = +m.data;
    t.el.classList.add('err');
    t.el.querySelector('.tile-empty').textContent = code === 101 || code === 150
      ? 'Bu videonun sahibi başka uygulamalarda oynatılmasına izin vermiyor.'
      : 'YouTube videosu açılamadı (kod ' + code + ').';
  });

  // YouTube çerçevesi kumanda odağını almasın
  window.addEventListener('blur', function () {
    setTimeout(function () {
      var a = document.activeElement;
      if (a && a.tagName === 'IFRAME') { try { a.blur(); } catch (e) {} try { window.focus(); } catch (e) {} }
    }, 0);
  });

  /* ---------------- Tuşlar ---------------- */
  var KEY = {
    LEFT: 37, UP: 38, RIGHT: 39, DOWN: 40, ENTER: 13,
    RED: 403, GREEN: 404, YELLOW: 405, BLUE: 406, CH_UP: 427, CH_DOWN: 428, PG_UP: 33, PG_DOWN: 34,
    PLAY: 415, PAUSE: 19, PLAYPAUSE: 10252, FF: 417, RW: 412, STOP: 413
  };

  function isBackKey(k, inInput) {
    return k === 10009 || k === 461 || k === 27 || (k === 8 && !inInput);
  }

  var exitArmed = 0;
  function exitApp() {
    if (Date.now() - exitArmed > 2500) { exitArmed = Date.now(); toast('Çıkmak için Geri tuşuna tekrar bas'); return; }
    try { if (window.tizen) { tizen.application.getCurrentApplication().exit(); return; } } catch (e) {}
    try { if (window.webOS && webOS.platformBack) { webOS.platformBack(); return; } } catch (e) {}
    window.close();
  }

  function goBack() {
    var z = zoneOf(document.activeElement), scr = currentScreen();
    if (scr === 'login') { exitApp(); return; }
    if (S.seriesView) {
      if (z === 'cats') { closeSeries(); return; }
      focusEl(S.zoneFocus.cats && S.zoneFocus.cats.offsetParent ? S.zoneFocus.cats : $('#cat-list .cat.active') || $('#cat-list .cat'));
      return;
    }
    if (z === 'items' || z === 'search' || z === 'settings' || z === 'find') {
      var c = S.section === 'settings' || S.section === 'find' ? $('.rail-item.active') : ($('#cat-list .cat.active') || $('#cat-list .cat'));
      focusEl(c);
      return;
    }
    if (z === 'cats') { focusEl($('.rail-item.active')); return; }
    exitApp();
  }

  function isPageKey(k) { return k === KEY.PG_DOWN || k === KEY.CH_DOWN || k === KEY.PG_UP || k === KEY.CH_UP; }

  function playerKey(e, k) {
    var type = S.play && S.play.type;
    var dir = { 37: 'left', 38: 'up', 39: 'right', 40: 'down' }[k];

    // Panel, menü ya da alt çubuk açıkken: kumanda ile gezinme
    if (P.layer) {
      var pa = document.activeElement, pin = pa && pa.tagName === 'INPUT';
      if (pin && (k === KEY.LEFT || k === KEY.RIGHT)) {
        try {
          if ((k === KEY.LEFT && pa.selectionStart > 0) || (k === KEY.RIGHT && pa.selectionStart < pa.value.length)) return;
        } catch (err) {}
      }
      if (pin && k === 8) return;
      if (isBackKey(k, false)) {
        e.preventDefault();
        if (P.layer === 'guide' && G.series && zoneOf(document.activeElement) === 'gitems') { guideCat(G.catId, G.series.idx); return; }
        // Listeler açıkken ikinci Geri: yayını kapatıp ana ekrana dön
        if (P.layer === 'guide') { closePlayer(); return; }
        closeLayer();
        return;
      }
      if (k === KEY.GREEN) { e.preventDefault(); if (P.layer === 'find') pfListen(); else openPlayerFind(true); return; }
      if (P.layer === 'menu' && (k === KEY.LEFT || k === KEY.RIGHT) && menuAdjust(k === KEY.LEFT ? -1 : 1)) { e.preventDefault(); return; }
      if (P.layer === 'guide' && (k === KEY.RED || k === 70)) { e.preventDefault(); guideToggleFav(); return; }
      if (isPageKey(k)) {
        e.preventDefault();
        for (var n = 0; n < 8; n++) move(k === KEY.PG_DOWN || k === KEY.CH_DOWN ? 'down' : 'up');
        return;
      }
      if (dir) { e.preventDefault(); move(dir); if (P.layer === 'bar') showOsd(); return; }
      if (k === KEY.PLAYPAUSE || k === KEY.PLAY || k === KEY.PAUSE) { e.preventDefault(); togglePause(); }
      return; // OK: odaktaki düğmeye tıklanır
    }

    if (M.on) { multiKey(e, k); return; }
    // Sonraki bölüm kartı açıkken: OK geçer, Geri kartı kapatır
    if (nextUpVisible()) {
      if (k === KEY.ENTER) { e.preventDefault(); playNextEp(); return; }
      if (isBackKey(k, false)) { e.preventDefault(); P.nextOff = true; nextUpHide(); return; }
    }
    // Geri: yayın kapanmaz, küçük pencerede devam eder ve listeler açılır
    if (isBackKey(k, false)) { e.preventDefault(); openGuide(); return; }
    e.preventDefault();
    switch (k) {
      case KEY.ENTER: if (type === 'live') openGuide(); else togglePause(); break;
      case KEY.PLAYPAUSE: togglePause(); break;
      case KEY.PLAY: if (video.paused) togglePause(); break;
      case KEY.PAUSE: if (!video.paused) togglePause(); break;
      case KEY.STOP: closePlayer(); break;
      case KEY.GREEN: openPlayerFind(true); break;
      case KEY.YELLOW: cycleZoom(); break;
      case KEY.BLUE: if (type === 'episode') openEpisodesMenu(); else showOsd(); break;
      case KEY.FF: seek(30); break;
      // Kanalı yalnızca CH / P tuşu değiştirir; yukarı / aşağı alt çubuğu açar
      case KEY.UP: case KEY.DOWN: openBar(); break;
      case KEY.CH_UP: case KEY.PG_UP: if (type === 'live') zap(1); else showOsd(); break;
      case KEY.CH_DOWN: case KEY.PG_DOWN: if (type === 'live') zap(-1); else showOsd(); break;
      case KEY.LEFT: case KEY.RIGHT:
        if (type === 'live') openBar(); else seek(k === KEY.LEFT ? -10 : 10); break;
      case KEY.RW: seek(-30); break;
      default: showOsd();
    }
  }

  /* ---------------- Hız ölçümü (TV'nin kendisinde) ---------------- */
  // Her tuş için: tuşa basıldığı an ile ekranın ilk yenilenmesi arasındaki süre (TV meşgulse bekleme dahil).
  // Her yayın için: açılması istendiği an ile görüntünün başladığı an arasındaki süre.
  var PM = { keys: [], opens: [], openAt: 0, openName: '', codes: [], timerLate: [], stall: { live: [], vod: [] } };
  // İzlerken uygulamanın ne kadar bekletildiğini ölç: her yarım saniyede bir kalp atışı, geç kalırsa kaydet
  (function () {
    var last = Date.now();
    setInterval(function () {
      var now = Date.now(), late = now - last - 500;
      last = now;
      if (currentScreen() !== 'player' || !S.play) return;
      var arr = PM.stall[S.play.type === 'live' ? 'live' : 'vod'];
      arr.push(Math.max(0, late));
      if (arr.length > 240) arr.shift();
    }, 500);
  })();
  var ZONE_NAMES = { items: 'liste', cats: 'kategoriler', rail: 'sol menü', search: 'arama kutusu', filters: 'filtreler', find: 'arama', settings: 'ayarlar', hero: 'vitrin' };
  function pmNow() { return window.performance && performance.now ? performance.now() : Date.now(); }
  function pmPlace() {
    var scr = currentScreen();
    if (scr === 'player') {
      if (P.layer === 'guide') return 'İzlerken açılan liste';
      if (P.layer === 'menu') return 'Oynatıcı menüsü';
      if (P.layer === 'find') return 'Sesli arama paneli';
      if (P.layer === 'bar') return 'Oynatıcı alt çubuğu';
      return S.play && S.play.type === 'live' ? 'Kanal izlerken' : 'Film / dizi izlerken';
    }
    if (scr === 'main') {
      if (D.open) return 'Bilgi sayfası';
      var z = zoneOf(document.activeElement);
      return (TITLES[S.section] || 'Ana ekran') + (z ? ', ' + (ZONE_NAMES[z] || z) : '');
    }
    return scr === 'login' ? 'Giriş' : String(scr || '');
  }
  document.addEventListener('keydown', function (e) {
    var now = pmNow(), ts = e.timeStamp;
    // Eski TV tarayıcılarında timeStamp saat değeri olabilir
    var t0 = ts && ts < now + 5 && now - ts < 10000 ? ts : (ts > 1e12 ? now - (Date.now() - ts) : now);
    var place = pmPlace();
    if (S.section === 'settings' && currentScreen() === 'main') return;
    var done = function () {
      var ms = Math.round(pmNow() - t0);
      PM.keys.push({ ms: ms, place: place, at: Date.now() });
      if (PM.keys.length > 200) PM.keys.shift();
    };
    if (window.requestAnimationFrame) requestAnimationFrame(done); else setTimeout(done, 0);
  }, true);
  function pmOpenStart(name) { PM.openAt = pmNow(); PM.openName = name; }
  function pmOpenDone() {
    if (!PM.openAt) return;
    PM.opens.push({ ms: Math.round(pmNow() - PM.openAt), name: PM.openName, at: Date.now() });
    if (PM.opens.length > 20) PM.opens.shift();
    PM.openAt = 0;
  }
  function pmSec(ms) { return (ms / 1000).toFixed(1).replace('.', ',') + ' sn'; }
  function pmHtml() {
    var k = PM.keys, o = PM.opens, row = function (a, b) { return '<div class="set-row"><span>' + a + '</span><span>' + esc(b) + '</span></div>'; };
    var html = '';
    if (!k.length) html += row('Tuş tepkisi', 'Henüz ölçüm yok. Biraz gezin, sonra buraya dön.');
    else {
      var sum = 0, slow = [];
      k.forEach(function (x) { sum += x.ms; if (x.ms >= 300) slow.push(x); });
      html += row('Tuş tepkisi (son ' + k.length + ' tuş)', 'ortalama ' + Math.round(sum / k.length) + ' ms');
      html += row('300 ms’den yavaş tuş', slow.length ? String(slow.length) : 'yok');
      slow.sort(function (a, b) { return b.ms - a.ms; }).slice(0, 3).forEach(function (x, i) {
        html += row(i ? '' : 'En yavaşlar', x.ms + ' ms, ' + x.place);
      });
    }
    if (o.length) {
      var last = o.slice(-5), s2 = 0, mx = last[0];
      last.forEach(function (x) { s2 += x.ms; if (x.ms > mx.ms) mx = x; });
      html += row('Yayın açılışı (son ' + last.length + ')', 'ortalama ' + pmSec(s2 / last.length) + ', en uzun ' + pmSec(mx.ms) + ' (' + mx.name + ')');
    }
    ['vod', 'live'].forEach(function (t) {
      var a = PM.stall[t];
      if (!a.length) return;
      var mx = Math.max.apply(null, a), over = a.filter(function (x) { return x > 300; }).length;
      html += row('İzlerken bekleme (' + (t === 'live' ? 'kanal' : 'film / dizi') + ')', 'en çok ' + mx + ' ms' + (over ? ', ' + over + ' kez 0,3 sn’den uzun' : ', sorun yok'));
    });
    if (AV.ctx) html += row('Ses senkronu', 'açık (sıfırlarsan ses yolu normale döner)');
    if (PM.timerLate.length) html += row('Zamanlayıcı gecikmesi (kanal)', 'en çok ' + Math.max.apply(null, PM.timerLate) + ' ms');
    if (PM.codes.length) html += '<div class="set-row"><span>Son basılan tuşlar</span><span class="pm-codes">' + PM.codes.map(esc).join('<br>') + '</span></div>';
    return html;
  }

  // Tuş basılı tutulunca TV olayları kuyruğa yığar ve imleç geç kalır: işlenemeyen tekrarları at
  var lastKeyAt = 0;
  // Ses tuşları (ses aç / kıs / sessiz): uygulama hiçbir şey yapmaz, sesi TV ayarlar
  var VOLUME_KEYS = { 447: 1, 448: 1, 449: 1, 173: 1, 174: 1, 175: 1, 181: 1, 182: 1, 183: 1, 24: 1, 25: 1 };
  document.addEventListener('keydown', function (e) {
    // Tuş kodu, adı ve hangi ekranda basıldığı (ses / kanal tuşu karışmasını bulmak için)
    var scr = currentScreen(), where = scr === 'player' ? (P.layer ? 'izlerken menü' : 'izlerken') : scr === 'main' ? 'ana ekran' : scr;
    PM.codes.push(e.keyCode + (e.key && e.key.length > 1 ? ' ' + e.key : '') + ' (' + where + ')');
    if (PM.codes.length > 16) PM.codes.shift();
    if (VOLUME_KEYS[e.keyCode]) { e.stopImmediatePropagation(); return; }
  }, true);
  document.addEventListener('keyup', function (e) {
    if (VOLUME_KEYS[e.keyCode]) { e.stopImmediatePropagation(); return; }
  }, true);
  document.addEventListener('keydown', function (e) {
    var now = Date.now();
    if (e.repeat && now - lastKeyAt < 70 && e.keyCode >= 37 && e.keyCode <= 40) { e.preventDefault(); return; }
    // Kanal tuşu basılı tutulursa her tekrar bir kanal sayılmasın: en fazla saniyede 4 kanal
    if (e.repeat && (e.keyCode === 427 || e.keyCode === 428 || e.keyCode === 33 || e.keyCode === 34) && now - lastKeyAt < 250) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    lastKeyAt = now;
  }, true);
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode, a = document.activeElement;
    var inInput = a && a.tagName === 'INPUT';
    if (currentScreen() === 'player') { playerKey(e, k); return; }
    if (D.open && currentScreen() === 'main') {
      if (isBackKey(k, false)) { e.preventDefault(); closeDetail(); return; }
      if (k === KEY.RED || k === 70) { e.preventDefault(); if (!D.trend) detailFav(); return; }
      var ddir = { 37: 'left', 38: 'up', 39: 'right', 40: 'down' }[k];
      if (ddir) { e.preventDefault(); move(ddir); }
      return;
    }
    if (isBackKey(k, inInput)) {
      e.preventDefault();
      if (inInput && k === 27 && a.value && a.id === 'search') { a.value = ''; applyFilter(); return; }
      goBack();
      return;
    }
    if (k === KEY.RED || (k === 70 && !inInput)) { e.preventDefault(); toggleFav(); return; }
    if (k === KEY.GREEN && currentScreen() === 'main') { e.preventDefault(); quickFind(); return; }
    if (k === KEY.PG_DOWN || k === KEY.CH_DOWN || k === KEY.PG_UP || k === KEY.CH_UP) {
      e.preventDefault();
      for (var n = 0; n < 8; n++) move(k === KEY.PG_DOWN || k === KEY.CH_DOWN ? 'down' : 'up');
      return;
    }
    var dir = { 37: 'left', 38: 'up', 39: 'right', 40: 'down' }[k];
    if (!dir) return;
    if (inInput && (dir === 'left' || dir === 'right')) {
      try {
        var atStart = a.selectionStart === 0 && a.selectionEnd === 0;
        var atEnd = a.selectionStart === a.value.length;
        if ((dir === 'left' && !atStart) || (dir === 'right' && !atEnd)) return;
      } catch (err) {}
    }
    e.preventDefault();
    move(dir);
  });

  // İçerik listesinde Enter ile arama kutusundan çıkınca listeye geç
  $('#search').addEventListener('keydown', function (e) {
    if (e.keyCode === 13) { e.preventDefault(); applyFilter(); focusEl($('#items .item')); }
  });
  ['#in-server', '#in-user', '#in-pass'].forEach(function (id, i, arr) {
    $(id).addEventListener('keydown', function (e) {
      if (e.keyCode !== 13) return;
      e.preventDefault();
      if (i < arr.length - 1) focusEl($(arr[i + 1])); else focusEl($('#btn-login'));
    });
  });

  /* ---------------- Platform ---------------- */
  function registerTizenKeys() {
    try {
      if (!window.tizen || !tizen.tvinputdevice) return;
      ['ChannelUp', 'ChannelDown', 'ColorF0Red', 'ColorF1Green', 'ColorF2Yellow', 'ColorF3Blue', 'MediaPlayPause', 'MediaPlay', 'MediaPause',
        'MediaFastForward', 'MediaRewind', 'MediaStop'].forEach(function (k) {
        try { tizen.tvinputdevice.registerKey(k); } catch (e) {}
      });
    } catch (e) {}
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && S.play) { savePos(true); video.pause(); }
  });

  /* ---------------- Başlat ---------------- */
  registerTizenKeys();
  if (S.acc) {
    $('#in-server').value = S.acc.server;
    $('#in-user').value = S.acc.user;
    $('#in-pass').value = S.acc.pass;
    showScreen('login');
    doLogin(S.acc);
  } else {
    showScreen('login');
    focusEl($('#in-server'));
  }
  window.XTV_BOOTED = true;
})();
