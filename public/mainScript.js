// クライアントからサーバーへの接続要求
const socket = io.connect();

// 接続時の処理
// ・サーバーとクライアントの接続が確立すると、
// 　サーバー側で、'connection'イベント
// 　クライアント側で、'connect'イベントが発生する
socket.on(
    'connect',
    () =>
    {
        console.log( 'connect' );
    } 
);

function trainIdUpload1(){
    // 入力内容を取得する
    var trainId1 = document.getElementById('trainIdForms1').value;  //画面の値を取得
    // Socket.ioサーバへ送信
    socket.emit('CtoSnewTrainId1',trainId1);
}

function trainIdUpload2(){
    // 入力内容を取得する
    var trainId2 = document.getElementById('trainIdForms2').value;  //画面の値を取得
    // Socket.ioサーバへ送信
    socket.emit('CtoSnewTrainId2',trainId2);
}

function infoTimeUpload(){
    // 入力内容を取得する
    var infoTime = document.getElementById('infoTimeForms').value;  //画面の値を取得
    // Socket.ioサーバへ送信
    socket.emit('CtoSnewInfoTime',infoTime);
}

//サーバーからの受信
socket.on('StoCnewTrainId1',function(newTrainId1){reNewTrainId1(newTrainId1)});
//受信した値を読み込む関数
function reNewTrainId1(newTrainId1){
    console.log( 'receiveNewTrainId1', newTrainId1 );
    document.getElementById('trainIdBox1').value = newTrainId1; 
    changeImage1();
}

socket.on('StoCnewTrainId2',function(newTrainId2){reNewTrainId2(newTrainId2)});
function reNewTrainId2(newTrainId2){
    console.log( 'receiveNewTrainId2', newTrainId2 );
    document.getElementById('trainIdBox2').value = newTrainId2;
    changeImage2();
}

socket.on('StoCnewInfoTime',function(newInfoTime){reNewInfoTime(newInfoTime)});
function reNewInfoTime(newInfoTime){
    console.log( 'receiveNewInfoTime', newInfoTime );
    document.getElementById('infoTimeBox').value = newInfoTime;
    changeText();
}

socket.on('StoCnewMarqueeText', function(newText){
    console.log('receiveNewMarqueeText', newText);
    const marquee = document.getElementById('marqueeDisplay');
    if (marquee) {
        marquee.innerText = newText;
    }
});

// 写真と行先画像を切り替える関数

function changeImage1() {
    // img要素と入力値を取得する
    let img1 = document.getElementById("imagePlace1");
    let img2 = document.getElementById("imagePlace2");
    var tid1 = document.getElementById("trainIdBox1").value;
     // img要素のsrcに画像ファイル名を設定する
    img1.src = "houkou/" + tid1 + ".png";
    img2.src = "train/" + tid1 + ".png";
	
	document.querySelector(`#noriba1`).animate([{ opacity: 1 },{ opacity: 0 }],
		{
			duration: 750,easing: 'steps(2,end)',iterations: 10,direction: 'alternate'
		}
		);
}
// 写真と行先画像を切り替える関数
function changeImage2() {
    // img要素と入力値を取得する
    let img3 = document.getElementById("imagePlace3");
    let img4 = document.getElementById("imagePlace4");  
    var tid2 = document.getElementById("trainIdBox2").value;
     // img要素のsrcに画像ファイル名を設定する
    img3.src = "houkou/" + tid2 + ".png";
    img4.src = "train/" + tid2 + ".png";
	document.querySelector(`#noriba2`).animate([{ opacity: 1 },{ opacity: 0 }],
		{
			duration: 750,easing: 'steps(2,end)',iterations: 10,direction: 'alternate'
		}
		);
}

//　インフォメーションの待ち時間の値をかえる関数
function changeText(){
    document.getElementById("infoTime").innerText = document.getElementById("infoTimeBox").value;
} 

//　入力用ウィンドウを開く関数
function openWindow1(url, name) {
    window.open(url, name, 'width=400,height=300');
}

//　一定間隔で関数を動かす関数
let timer1;
function clickBtn1() {
    if(timer1){
        clickBtn2();
    }
    timer1 = setInterval(proc1, 12200);
}
proc1 = function () {
    changeImage1();
    changeImage2();
    changeText();
}
function clickBtn2() {
        clearInterval(timer1);
}

