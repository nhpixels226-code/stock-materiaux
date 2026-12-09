/* pdf-gen.js — Générateur PDF minimal, 100 % hors-ligne, zéro dépendance
   Produit un fichier PDF 1.4 valide avec tableau paginé, en-tête répété,
   couleurs entrées/sorties, lignes alternées. Format A4 paysage.
   Usage : PDFG.table({ title, subtitle, headers[], rows[{cells[], type}], colWidths[] }) → Uint8Array */
(function(){'use strict';

function pdfStr(s){
  var r='(';
  for(var i=0;i<s.length;i++){
    var c=s.charCodeAt(i);
    if(c===40)r+='\\(';
    else if(c===41)r+='\\)';
    else if(c===92)r+='\\\\';
    else if(c===160)r+=' ';
    else if(c>=32&&c<128)r+=s[i];
    else if(c<256)r+='\\'+('000'+c.toString(8)).slice(-3);
    else r+='?';
  }
  return r+')';
}

var HW={' ':278,'!':278,'"':355,'#':556,'$':556,'%':889,'&':667,'\'':191,'(':333,')':333,'*':389,'+':584,',':278,'-':333,'.':278,'/':278,
'0':556,'1':556,'2':556,'3':556,'4':556,'5':556,'6':556,'7':556,'8':556,'9':556,':':278,';':278,'<':584,'=':584,'>':584,'?':556,
'A':667,'B':667,'C':722,'D':722,'E':667,'F':611,'G':778,'H':722,'I':278,'J':500,'K':667,'L':556,'M':833,'N':722,'O':778,'P':667,'Q':778,'R':722,'S':667,'T':611,'U':722,'V':667,'W':944,'X':667,'Y':667,'Z':611,
'a':556,'b':556,'c':500,'d':556,'e':556,'f':278,'g':556,'h':556,'i':222,'j':222,'k':500,'l':222,'m':833,'n':556,'o':556,'p':556,'q':556,'r':333,'s':500,'t':278,'u':556,'v':500,'w':722,'x':500,'y':500,'z':500};
var HWB={' ':278,'!':333,'"':474,'#':556,'$':556,'%':889,'&':722,'\'':238,'(':333,')':333,'*':389,'+':584,',':278,'-':333,'.':278,'/':278,
'0':556,'1':556,'2':556,'3':556,'4':556,'5':556,'6':556,'7':556,'8':556,'9':556,':':333,';':333,'<':584,'=':584,'>':584,'?':611,
'A':722,'B':722,'C':722,'D':722,'E':667,'F':611,'G':778,'H':722,'I':278,'J':556,'K':722,'L':611,'M':833,'N':722,'O':778,'P':667,'Q':778,'R':722,'S':667,'T':611,'U':722,'V':667,'W':944,'X':667,'Y':667,'Z':611,
'a':556,'b':611,'c':556,'d':611,'e':556,'f':333,'g':611,'h':611,'i':278,'j':278,'k':556,'l':278,'m':889,'n':611,'o':611,'p':611,'q':611,'r':389,'s':556,'t':333,'u':611,'v':556,'w':778,'x':556,'y':556,'z':500};

function tw(s,size,bold){
  var w=0,t=bold?HWB:HW;
  for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);w+=(c===160?278:(t[s[i]]||556))}
  return w*size/1000;
}
function truncate(s,maxW,size,bold){
  if(tw(s,size,bold)<=maxW)return s;
  var t=s;while(t.length>1&&tw(t+'…',size,bold)>maxW)t=t.slice(0,-1);
  return t+'…';
}

window.PDFG={
  table:function(o){
    var W=841.89,H=595.28,ML=36,MR=36,MT=36,MB=36;
    var usable=W-ML-MR;
    var cw=o.colWidths||o.headers.map(function(){return 90});
    var totalCw=0;for(var i=0;i<cw.length;i++)totalCw+=cw[i];
    var sc=usable/totalCw;
    var cols=[];for(var i=0;i<cw.length;i++)cols.push(cw[i]*sc);
    var fs=8,hfs=8,rh=14,hh=17;
    var rightCols=o.rightAlign||{};

    var objs=[],oid=0;
    function addObj(c){oid++;objs.push({id:oid,c:c});return oid}

    var f1=addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    var f2=addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    var pagesId=addObj('');

    var rows=o.rows||[];
    var firstPageRows=Math.floor((H-MT-MB-50-hh)/rh);
    var otherPageRows=Math.floor((H-MT-MB-hh)/rh);
    var totalPages=rows.length<=firstPageRows?1:1+Math.ceil((rows.length-firstPageRows)/otherPageRows);
    if(totalPages<1)totalPages=1;

    var pageIds=[];
    var ri=0,pg=0;
    var first=true;

    while(first||ri<rows.length){
      first=false;pg++;
      var s='';
      var y=H-MT;

      if(pg===1){
        s+='BT /F2 13 Tf '+ML+' '+(y-13)+' Td '+pdfStr(o.title||'')+' Tj ET\n';
        y-=19;
        s+='BT /F1 9 Tf 0.4 0.46 0.53 rg '+ML+' '+(y-9)+' Td '+pdfStr(o.subtitle||'')+' Tj 0 0 0 rg ET\n';
        y-=17;
      }

      s+='0.122 0.22 0.392 rg '+ML+' '+(y-hh)+' '+usable+' '+hh+' re f\n';
      var hx=ML;
      for(var i=0;i<o.headers.length;i++){
        var htxt=truncate(o.headers[i],cols[i]-6,hfs,true);
        var tx=hx+3;
        if(rightCols[i])tx=hx+cols[i]-3-tw(htxt,hfs,true);
        s+='BT /F2 '+hfs+' Tf 1 1 1 rg '+tx+' '+(y-hh+5)+' Td '+pdfStr(htxt)+' Tj 0 0 0 rg ET\n';
        hx+=cols[i];
      }
      y-=hh;

      while(ri<rows.length&&y-rh>=MB){
        var row=rows[ri];
        if(ri%2===1)s+='0.969 0.973 0.98 rg '+ML+' '+(y-rh)+' '+usable+' '+rh+' re f\n';
        s+='0.886 0.91 0.937 RG 0.5 w '+ML+' '+(y-rh)+' m '+(ML+usable)+' '+(y-rh)+' l S\n';

        var cx=ML;var isE=row.type==='E';
        for(var j=0;j<row.cells.length;j++){
          var cell=String(row.cells[j]==null?'':row.cells[j]);
          var clr='0.118 0.145 0.192 rg';
          var bold=false;
          if(j===1||j===4){clr=isE?'0.086 0.396 0.204 rg':'0.6 0.106 0.106 rg';if(j===4)bold=true}
          var fnt=bold?'/F2':'/F1';
          var maxCW=cols[j]-6;
          var txt=truncate(cell,maxCW,fs,bold);
          var tx2=cx+3;
          if(rightCols[j])tx2=cx+cols[j]-3-tw(txt,fs,bold);
          s+='BT '+fnt+' '+fs+' Tf '+clr+' '+tx2+' '+(y-rh+4)+' Td '+pdfStr(txt)+' Tj 0 0 0 rg ET\n';
          cx+=cols[j];
        }
        y-=rh;ri++;
      }

      var pn='Page '+pg+' / '+totalPages;
      s+='BT /F1 7 Tf 0.5 0.5 0.5 rg '+(W-MR-tw(pn,7,false)-4)+' '+(MB-12)+' Td '+pdfStr(pn)+' Tj ET\n';

      var cid=addObj('<< /Length '+s.length+' >>\nstream\n'+s+'endstream');
      var pid=addObj('<< /Type /Page /Parent '+pagesId+' 0 R /MediaBox [0 0 '+W+' '+H+'] /Contents '+cid+' 0 R /Resources << /Font << /F1 '+f1+' 0 R /F2 '+f2+' 0 R >> >> >>');
      pageIds.push(pid);

      if(ri>=rows.length)break;
    }

    var kids=[];for(var i=0;i<pageIds.length;i++)kids.push(pageIds[i]+' 0 R');
    objs[pagesId-1].c='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+pageIds.length+' >>';
    var catId=addObj('<< /Type /Catalog /Pages '+pagesId+' 0 R /ViewerPreferences << /PrintScaling /None >> >>');

    var pdf='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';
    var offs=[];
    for(var i=0;i<objs.length;i++){offs.push(pdf.length);pdf+=objs[i].id+' 0 obj\n'+objs[i].c+'\nendobj\n'}
    var xref=pdf.length;
    pdf+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
    for(var i=0;i<offs.length;i++)pdf+=('0000000000'+offs[i]).slice(-10)+' 00000 n \n';
    pdf+='trailer\n<< /Size '+(objs.length+1)+' /Root '+catId+' 0 R >>\nstartxref\n'+xref+'\n%%EOF';

    var bytes=new Uint8Array(pdf.length);
    for(var i=0;i<pdf.length;i++)bytes[i]=pdf.charCodeAt(i);
    return bytes;
  }
};
})();
