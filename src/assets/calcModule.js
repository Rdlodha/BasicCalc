const functionality={
    memoryFn:{
        memoryTrack:[],
        memoryCreate:function(input){  
            this.memoryClear();
            this.memoryTrack.push(input ?? 0 );
            return this.memoryTrack;
        },
        memoryClear:function(){
           return this.memoryTrack=[];
        },
        memoryMinus:function(input){
            console.log(`${input} -= ${this.memoryTrack[this.memoryMinus.length-1]}`)
            return this.memoryTrack[this.memoryTrack.length-1] -= input ;
        },
        memoryPlus:function(input){
            return this.memoryTrack[this.memoryTrack.length-1] +=input;
        }    
    }
    
}