'use strict';
const Dash={isOpen:()=>paused,pause(){if(started&&!over){paused=true;down=fire=false}},resume(){paused=false;wake()},toggle(){paused?this.resume():this.pause()},init(o){try{let d=JSON.parse(localStorage.getItem('dash:rosie'));if(d)o.load(d.data||d)}catch{}}};
