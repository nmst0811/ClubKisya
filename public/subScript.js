function kakutei(){
    if(!window.opener || window.opener.closed){
      alert("呼び出し元が既に閉じられています。");
      return false;
    }
   
    var koTxt = document.getElementById('trtxt1').value;  //子画面の値を取得
    var oyaTxt = window.opener.document.getElementById('trainIdBox1');  //値をセットするオブジェクトを取得
    if(oyaTxt != null){  //値をセットする先が存在する場合は値をセットする
      oyaTxt.value = koTxt
    }
  
    var koTxt = document.getElementById('trtxt2').value;  //子画面の値を取得
    var oyaTxt = window.opener.document.getElementById('trainIdBox2');  //値をセットするオブジェクトを取得
    if(oyaTxt != null){  //値をセットする先が存在する場合は値をセットする
      oyaTxt.value = koTxt
    }
  
    var koTxt = document.getElementById('infotxt').value;  //子画面の値を取得
    var oyaTxt = window.opener.document.getElementById('infoTimeBox');  //値をセットするオブジェクトを取得
    if(oyaTxt != null){  //値をセットする先が存在する場合は値をセットする
      oyaTxt.value = koTxt
    }
   
  }