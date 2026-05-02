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
    
    const btn1Text = document.getElementById('btn1-text');
	const btn1 = document.getElementById('noriba1');
	btn1Text.classList.remove('hidden');
	btn1Text.classList.add('popup-message');

	btn1Text.addEventListener('animationend', () => {
	  btn1Text.classList.remove('popup-message');
	  btn1Text.classList.add('hidden');
	});
	
    //alert('1番線のIDを送信(OKを押すと送信)');
}

function trainIdUpload2(){
    // 入力内容を取得する
    var trainId2 = document.getElementById('trainIdForms2').value;  //画面の値を取得
    // Socket.ioサーバへ送信
    socket.emit('CtoSnewTrainId2',trainId2);
    
    const btn2Text = document.getElementById('btn2-text');
	const btn2 = document.getElementById('noriba2');
	btn2Text.classList.remove('hidden');
	btn2Text.classList.add('popup-message');

	btn2Text.addEventListener('animationend', () => {
	  btn2Text.classList.remove('popup-message');
	  btn2Text.classList.add('hidden');
	});
	
    //alert('2番線のIDを送信(OKを押すと送信)');
}

function infoTimeUpload(){
    // 入力内容を取得する
    var infoTime = document.getElementById('infoTimeForms').value;  //画面の値を取得
    // Socket.ioサーバへ送信
    socket.emit('CtoSnewInfoTime',infoTime);
    
    const btnTimeText = document.getElementById('btnTime-text');
	const btnTime = document.getElementById('time');
	btnTimeText.classList.remove('hidden');
	btnTimeText.classList.add('popup-message');

	btnTimeText.addEventListener('animationend', () => {
	  btnTimeText.classList.remove('popup-message');
	  btnTimeText.classList.add('hidden');
	});
	
    //alert('待ち時間を送信しました');
}

function marqueeUpload(){
    // 入力内容を取得する
    var marqueeText = document.getElementById('marqueeForms').value;  //画面の値を取得
    // Socket.ioサーバへ送信
    socket.emit('CtoSnewMarqueeText',marqueeText);
    
    const btnMarqueeText = document.getElementById('btnMarquee-text');
	btnMarqueeText.classList.remove('hidden');
	btnMarqueeText.classList.add('popup-message');

	btnMarqueeText.addEventListener('animationend', () => {
	  btnMarqueeText.classList.remove('popup-message');
	  btnMarqueeText.classList.add('hidden');
	});
}