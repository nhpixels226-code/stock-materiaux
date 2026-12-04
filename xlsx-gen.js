/* xlsx-gen.js — Générateur XLSX minimal, 100 % hors-ligne, zéro dépendance
   Shared strings + styles OOXML compatible Excel 2007+
   Styles : HDR=1 CELL=2 NUM=3 IN=4 IN_N=5 OUT=6 OUT_N=7
            TITLE=8 BOLD_C=9 GE=10 GE_N=11 OK=12 WARN=13 BAD=14 */
(function(){'use strict';

/* ── CRC-32 ───────────────────────────────────── */
const CT=new Uint32Array(256);
for(let i=0;i<256;i++){let v=i;for(let j=0;j<8;j++)v=v&1?0xEDB88320^(v>>>1):v>>>1;CT[i]=v}
function crc32(b){let c=-1>>>0;for(let i=0;i<b.length;i++)c=CT[(c^b[i])&0xFF]^(c>>>8);return(c^-1)>>>0}

const TE=new TextEncoder();
function u8(s){return TE.encode(s)}

/* ── ZIP store (pas de compression) ───────────── */
function mkzip(files){
  const loc=[],cen=[];let off=0;
  for(const{name,data}of files){
    const n=u8(name),d=data,cr=crc32(d),sz=d.length;
    const lh=new Uint8Array(30+n.length);const lv=new DataView(lh.buffer);
    lv.setUint32(0,0x04034b50,!0);lv.setUint16(4,20,!0);
    lv.setUint32(14,cr,!0);lv.setUint32(18,sz,!0);lv.setUint32(22,sz,!0);
    lv.setUint16(26,n.length,!0);lh.set(n,30);
    const ch=new Uint8Array(46+n.length);const cv=new DataView(ch.buffer);
    cv.setUint32(0,0x02014b50,!0);cv.setUint16(4,20,!0);cv.setUint16(6,20,!0);
    cv.setUint32(16,cr,!0);cv.setUint32(20,sz,!0);cv.setUint32(24,sz,!0);
    cv.setUint16(28,n.length,!0);cv.setUint32(42,off,!0);ch.set(n,46);
    loc.push(lh,d);cen.push(ch);off+=lh.length+sz;
  }
  const cs=cen.reduce((a,c)=>a+c.length,0);
  const eo=new Uint8Array(22);const ev=new DataView(eo.buffer);
  ev.setUint32(0,0x06054b50,!0);ev.setUint16(8,files.length,!0);
  ev.setUint16(10,files.length,!0);ev.setUint32(12,cs,!0);ev.setUint32(16,off,!0);
  const out=new Uint8Array(off+cs+22);let p=0;
  for(const b of loc){out.set(b,p);p+=b.length}
  for(const b of cen){out.set(b,p);p+=b.length}
  out.set(eo,p);return out;
}

/* ── XML helpers ──────────────────────────────── */
function X(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function colL(n){let s='';n++;while(n>0){n--;s=String.fromCharCode(65+n%26)+s;n=Math.floor(n/26)}return s}

/* ── Shared Strings ──────────────────────────── */
function collectStrings(sheets){
  const map=new Map();const arr=[];let count=0;
  for(const sheet of sheets){
    for(const row of sheet.rows){
      if(!row||!row.length)continue;
      for(const cell of row){
        if(cell==null)continue;
        let v;
        if(typeof cell==='object'&&cell!==null&&'v' in cell)v=cell.v;else v=cell;
        if(v!=null&&v!==''&&typeof v!=='number'){
          const sv=String(v);
          if(!map.has(sv)){map.set(sv,arr.length);arr.push(sv)}
          count++;
        }
      }
    }
  }
  return{map,arr,count};
}

function ssXml(arr,count){
  let x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  x+=`<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${count}" uniqueCount="${arr.length}">`;
  for(const s of arr)x+=`<si><t>${X(s)}</t></si>`;
  return x+'</sst>';
}

/* ── Feuille XML (ordre OOXML : sheetViews → cols → sheetData → mergeCells) */
function sheetXml(rows,o,strMap){
  let x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
  if(o.freeze)x+=`<sheetViews><sheetView workbookViewId="0"><pane ySplit="${o.freeze}" topLeftCell="A${o.freeze+1}" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>`;
  if(o.cols){x+='<cols>';o.cols.forEach((w,i)=>x+=`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`);x+='</cols>'}
  x+='<sheetData>';
  for(let r=0;r<rows.length;r++){
    if(!rows[r]||!rows[r].length)continue;
    x+=`<row r="${r+1}">`;
    for(let c=0;c<rows[r].length;c++){
      let cell=rows[r][c];if(cell==null)continue;
      let v,s=0;
      if(typeof cell==='object'&&cell!==null&&'v' in cell){v=cell.v;s=cell.s||0}else{v=cell}
      const cr=colL(c)+(r+1);
      if(v==null||v===''){if(s>0)x+=`<c r="${cr}" s="${s}"/>`;continue}
      if(typeof v==='number'){
        x+=`<c r="${cr}" s="${s}"><v>${v}</v></c>`;
      }else{
        const idx=strMap.get(String(v));
        x+=`<c r="${cr}" s="${s}" t="s"><v>${idx}</v></c>`;
      }
    }
    x+='</row>';
  }
  x+='</sheetData>';
  if(o.merges?.length){x+='<mergeCells>';o.merges.forEach(m=>x+=`<mergeCell ref="${m}"/>`);x+='</mergeCells>'}
  return x+'</worksheet>';
}

/* ── Styles prédéfinis ────────────────────────── */
const STYLES='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
+'<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
+'<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00"/></numFmts>'
+'<fonts count="7">'
+'<font><sz val="11"/><name val="Calibri"/></font>'
+'<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>'
+'<font><b/><sz val="11"/><name val="Calibri"/></font>'
+'<font><b/><sz val="14"/><color rgb="FF1F3864"/><name val="Calibri"/></font>'
+'<font><b/><sz val="11"/><color rgb="FF15803D"/><name val="Calibri"/></font>'
+'<font><b/><sz val="11"/><color rgb="FFA16207"/><name val="Calibri"/></font>'
+'<font><b/><sz val="11"/><color rgb="FFB91C1C"/><name val="Calibri"/></font>'
+'</fonts>'
+'<fills count="7">'
+'<fill><patternFill patternType="none"/></fill>'
+'<fill><patternFill patternType="gray125"/></fill>'
+'<fill><patternFill patternType="solid"><fgColor rgb="FF1F3864"/></patternFill></fill>'
+'<fill><patternFill patternType="solid"><fgColor rgb="FFDCFCE7"/></patternFill></fill>'
+'<fill><patternFill patternType="solid"><fgColor rgb="FFFFEDD5"/></patternFill></fill>'
+'<fill><patternFill patternType="solid"><fgColor rgb="FFEDF1F7"/></patternFill></fill>'
+'<fill><patternFill patternType="solid"><fgColor rgb="FFE0E7FF"/></patternFill></fill>'
+'</fills>'
+'<borders count="2">'
+'<border><left/><right/><top/><bottom/><diagonal/></border>'
+'<border><left style="thin"><color rgb="FFD1D5DB"/></left><right style="thin"><color rgb="FFD1D5DB"/></right><top style="thin"><color rgb="FFD1D5DB"/></top><bottom style="thin"><color rgb="FFD1D5DB"/></bottom><diagonal/></border>'
+'</borders>'
+'<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
+'<cellXfs count="15">'
+'<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
+'<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'
+'<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>'
+'<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>'
+'<xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1"/>'
+'<xf numFmtId="164" fontId="0" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1"/>'
+'<xf numFmtId="0" fontId="0" fillId="4" borderId="1" xfId="0" applyFill="1" applyBorder="1"/>'
+'<xf numFmtId="164" fontId="0" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1"/>'
+'<xf numFmtId="0" fontId="3" fillId="5" borderId="0" xfId="0" applyFont="1" applyFill="1"/>'
+'<xf numFmtId="0" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>'
+'<xf numFmtId="0" fontId="0" fillId="6" borderId="1" xfId="0" applyFill="1" applyBorder="1"/>'
+'<xf numFmtId="164" fontId="0" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1"/>'
+'<xf numFmtId="0" fontId="4" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>'
+'<xf numFmtId="0" fontId="5" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>'
+'<xf numFmtId="0" fontId="6" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>'
+'</cellXfs>'
+'<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'
+'</styleSheet>';

/* ── Pièces fixes OOXML ───────────────────────── */
function contentTypes(n){
  let x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
    +'<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
    +'<Default Extension="xml" ContentType="application/xml"/>'
    +'<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
    +'<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
    +'<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>';
  for(let i=1;i<=n;i++)x+=`<Override PartName="/xl/worksheets/sheet${i}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`;
  return x+'</Types>';
}

const ROOT_RELS='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';

function wbXml(names){
  let x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>';
  names.forEach((n,i)=>x+=`<sheet name="${X(n)}" sheetId="${i+1}" r:id="rId${i+1}"/>`);
  return x+'</sheets></workbook>';
}

function wbRels(n){
  let x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">';
  for(let i=1;i<=n;i++)x+=`<Relationship Id="rId${i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i}.xml"/>`;
  x+=`<Relationship Id="rId${n+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`;
  return x+`<Relationship Id="rId${n+2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/></Relationships>`;
}

/* ── API publique ─────────────────────────────── */
window.XLSX={
  S:{HDR:1,CELL:2,NUM:3,IN:4,IN_N:5,OUT:6,OUT_N:7,TITLE:8,BOLD_C:9,GE:10,GE_N:11,OK:12,WARN:13,BAD:14},
  book:function(sheets){
    const ss=collectStrings(sheets);
    const names=sheets.map(s=>s.name),n=sheets.length;
    const files=[
      {name:'[Content_Types].xml',data:u8(contentTypes(n))},
      {name:'_rels/.rels',data:u8(ROOT_RELS)},
      {name:'xl/workbook.xml',data:u8(wbXml(names))},
      {name:'xl/_rels/workbook.xml.rels',data:u8(wbRels(n))},
      {name:'xl/styles.xml',data:u8(STYLES)},
      {name:'xl/sharedStrings.xml',data:u8(ssXml(ss.arr,ss.count))}
    ];
    sheets.forEach((s,i)=>files.push({name:`xl/worksheets/sheet${i+1}.xml`,data:u8(sheetXml(s.rows,s,ss.map))}));
    return mkzip(files);
  }
};

})();
