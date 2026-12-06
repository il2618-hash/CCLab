//popup items
let bedImg, TVImg, openboxImg, closeboxImg, carImg, phoneImg, computerImg
//apps
let subwaySurf, talkingTom, templeRun, saveCarrot, jetPack, eryDayRun, fruitNinja, ski, phoneScreen
//toys
let doll,fishToy,gameConsole,niuCar,spinTop,sword,yoyo

//yaoyaoCar
let carSong
let carRock = false

//computer Assets
let computerScreen

let items=[] //homepage items
let toybox

//cartoon videos
let cartoon=[]
let channel=0

//bed assets
let andersonBook
let story=""

let popUpIndex
let popUpOpen= false

let closeX=35, closeY=35, closeR=40 //position for close button

async function setup(){
  //adds custom canva to allow change cursor
  let cvs= createCanvas(1000, 600);
  cvs.class("changeCursor") 

  //load images from assets
  bedImg= await loadImage("assets/carbed.png")
  TVImg= await loadImage("assets/TV.png")
  openboxImg= await loadImage("assets/toyboxopen.png")
  closeboxImg= await loadImage("assets/toyboxclosed.png")
  carImg= await loadImage("assets/yaoyaocar.png")
  phoneImg= await loadImage("assets/phone.png")
  computerImg= await loadImage("assets/computer.png")

  //phone games
  jewel= await loadImage("assets/Phone/jewel.png")
  talkingTom= await loadImage("assets/Phone/talkingTom.png")
  templeRun= await loadImage("assets/Phone/templeRun.png")
  saveCarrot= await loadImage("assets/Phone/saveCarrot.png")
  jetPack= await loadImage("assets/Phone/jetPack.png")
  eryDayRun= await loadImage("assets/Phone/eryDayRun.png")
  fruitNinja= await loadImage("assets/Phone/fruitNinja.png")
  ski= await loadImage("assets/Phone/ski.png")
  phoneScreen= await loadImage("assets/Phone/phoneScreen.png")

  //computer games
  computerScreen=await loadImage("assets/Computer/computerScreen.png")

  //toys
  doll= await loadImage("assets/Toys/doll.png")
  fishToy= await loadImage("assets/Toys/fishing.png")
  gameConsole= await loadImage("assets/Toys/gameC.png")
  niuCar= await loadImage("assets/Toys/niuCar.png")
  spinTop= await loadImage("assets/Toys/spinTop.png")
  sword= await loadImage("assets/Toys/sword.png")
  yoyo= await loadImage("assets/Toys/youyouBall.png")

  //bedtime book
  andersonBook= await loadImage("assets/anderson.png")

  // Separate list to open/close box when mouse hover
  toybox= new Item(closeboxImg, 240, 380, 160, 160) //item index 0
  items.push(toybox);

  // Push items to items list
  items.push(new Item(TVImg, 0, 320, 100, 200)) //item index 1
  items.push(new Item(phoneImg,500,50,60,50)) //item index 2
  items.push(new Item(computerImg,700,50,150,130)) //item index 3
  items.push(new Item(bedImg, 520, 250, 480, 350)) //item index 4
  items.push(new Item(carImg, 0, 0, 180, 200)) //item index 5

  //tvChannels Cartoon Video
  let 喜洋洋 =createVideo("assets/Videos/喜洋洋.mp4")
  喜洋洋.hide()
  cartoon.push(喜洋洋)

  let 开心超人 =createVideo("assets/Videos/开心超人.mp4")
  开心超人.hide()
  cartoon.push(开心超人)

  let 弹珠传说 =createVideo("assets/Videos/弹珠传说.mp4")
  弹珠传说.hide()
  cartoon.push(弹珠传说)

  let 恐龙宝贝 =createVideo("assets/Videos/恐龙宝贝.mp4")
  恐龙宝贝.hide()
  cartoon.push(恐龙宝贝)

  let 电击小子 =createVideo("assets/Videos/电击小子.mp4")
  电击小子.hide()
  cartoon.push(电击小子)

  let 超兽武装 =createVideo("assets/Videos/超兽武装.mp4")
  超兽武装.hide()
  cartoon.push(超兽武装)

  let 铁甲威虫 =createVideo("assets/Videos/铁甲威虫.mp4")
  铁甲威虫.hide()
  cartoon.push(铁甲威虫)

  let 铠甲勇士 =createVideo("assets/Videos/铠甲勇士.mp4")
  铠甲勇士.hide()
  cartoon.push(铠甲勇士)

  carSong=createAudio("assets/Sounds/carSong.mp3")
  carSong.hide()
}

function draw(){
  background(252, 240, 190);

  //Mouse hover to open/close box (when no pop up)
  if (toybox.isHovered() && !popUpOpen){
    toybox.img=openboxImg
  } else {
    toybox.img=closeboxImg
  }

  //draw room
  let hovering = false
  for (let item of items){
    item.display()
    if (item.isHovered()){
      hovering = true
    }
  }

  if (popUpOpen){
    console.log('pop up open')
    if (popUpIndex==0){
      popupToyBox()
    } else if (popUpIndex==1){
      popupTV()
    } else if(popUpIndex==2){
      popupPhone()
    } else if(popUpIndex==3){
      popupComputer()
    } else if (popUpIndex==4){
      popupBed()
    } else if(popUpIndex==5){
      popupCar()
    }

    cursor(isOverClsBtn()? HAND : ARROW)
  } else {
    cursor(hovering ? HAND : ARROW)
  }
}

function isHovered(){
  if (toybox.isHovered()){
    toybox.img= (toybox.img === closeboxImg) ? openboxImg : closeboxImg
  }
}

//Pop up window by Huiyi
function mousePressed(){
  //if pop up is open
  if (popUpOpen==true){
    if(isOverClsBtn()){  //if mouse is over the close button
      console.log('close button');
      popUpOpen = false; //turn popUpOpen to false; 
      if (popUpIndex==1){
        cartoon[channel].pause() //if tv popup open, play cartoon
      } else if (popUpIndex==5){
        carRock= false
        carSong.pause()
        carSong.time(0)
      }
    } else if (popUpIndex==1){
      cartoon[channel].pause()
      channel=(channel+1)%cartoon.length
      cartoon[channel].time(0)
      cartoon[channel].volume(1)
      cartoon[channel].loop()
     } else if (popUpIndex==5){ //when car popup is open
      carRock=!carRock
      if (carRock){
        carSong.volume(1)
        carSong.loop()
      } else {
      carSong.pause()
     }
    }
  }
  //If pop up window is not open, assign an value to popUpIndex and set popUpOpen to true
  else {
    for (let i = 0; i < items.length; i++){
      if (items[i].isHovered()){
      popUpIndex = i
      console.log(popUpIndex)
      popUpOpen=true;

      //play channel when open TV
      if (i==1){
        cartoon[channel].volume(1)
        cartoon[channel].loop()
        }
      }
    }
  }
}

function isOverClsBtn(){
  if (dist(mouseX,mouseY,closeX,closeY)<closeR){
    return true;
  }
  else{
    return false;
  }
}

function drawPopupWindow() {
  push();
  noStroke();
  fill(0, 150);
  rect(0, 0, width, height);
  fill(255);
  stroke(80);
  strokeWeight(3);
  rect(0, 0, 1000, 600, 20);

  // Draw close button
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(24);
  text("X", closeX, closeY);
  pop();
}

function popupTV(){
  drawPopupWindow()
  push()
  imageMode(CENTER)
  //tv box
  fill(65,55,50)
  stroke(40)
  strokeWeight(3)
  rect(100,50,800,500,24)

  image(cartoon[channel],width/2,height/2,700,400)
  pop()
}

function popupToyBox(){
  drawPopupWindow()
  push()
  image(doll,80,140,160,240)
  image(fishToy,220,400,150,150)
  image(gameConsole,400,350,150,150)
  image(niuCar,700,380,250,180)
  image(spinTop,780,200,110,110)
  image(sword,300,50,300,300)
  image(yoyo,550,100,115,115)
  pop()
}

function popupPhone(){
  drawPopupWindow()
  push()
  imageMode(CENTER)
  image(phoneScreen,width/2,height/2,750,630)
  image(jewel,300,140,80,80)
  image(talkingTom,410,140,80,80)
  image(templeRun,520,140,100,100)
  image(saveCarrot,630,140,80,80)
  image(jetPack,300,265,80,80)
  image(eryDayRun,410,265,80,80)
  image(fruitNinja,520,265,80,80)
  image(ski,630,265,80,80)

  //app names
  fill(255)
  text("宝石迷阵",277,195)
  text("Talking Tom",380,195)
  text("Temple Run",492,195)
  text("保卫萝卜",607,195)
  text("Jetpack Joyride",258,320)
  text("天天酷跑",385,320)
  text("Fruit Ninja",495,320)
  text("滑雪大冒险",600,320)
  pop()
}

function popupComputer(){
  drawPopupWindow()
  push()
  imageMode(CENTER)
  image(computerScreen,width/2,height/2,900,500)
  pop()
}

function popupBed(){
  drawPopupWindow()
  push()
  fill(39,68,129)
  imageMode(CENTER)
  image(andersonBook,width/2,height/2,800,500)
  pop()
}

function popupCar(){
  drawPopupWindow()
  push()
  translate(width/2,height/2) //ai rocking

  if (carRock){
    rotate(sin(frameCount*0.1)*0.12)
  }

  imageMode(CENTER)
  image(carImg,0,0,460,480)
  pop()
}


class Item{
  constructor(img, x, y, w, h){
    this.img=img
    this.x=x
    this.y=y
    this.w=w
    this.h=h
  }

  //check if mouse hover over item
  isHovered(){
    return (
      mouseX > this.x && mouseX < this.x + this.w && mouseY > this.y && mouseY < this.y + this.h
    )
  }

  //if mouse hover over item, item scale scale bigger
  display(){
    push()
    translate(this.x+this.w/2, this.y+this.h/2)
    if (this.isHovered()){
      scale(1.1)
    }

    imageMode(CENTER)
    image(this.img,0,0, this.w, this.h)
    pop()
  }
}