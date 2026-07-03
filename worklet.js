class VoiceProcessor extends AudioWorkletProcessor {

  constructor(){
    super();
    this.mode = "normal";

    this.port.onmessage = (e)=>{
      this.mode = e.data.mode;
    };
  }

  process(inputs, outputs){
    const input = inputs[0];
    const output = outputs[0];

    if(!input || !input[0]) return true;

    const inChannel = input[0];
    const outChannel = output[0];

    for(let i=0;i<inChannel.length;i++){

      let x = inChannel[i];

      switch(this.mode){

        case "female":
          x = x * 1.6;
          x = Math.tanh(x);
          break;

        case "male":
          x = x * 0.6;
          break;

        case "robot":
          x = Math.sign(x) * Math.pow(Math.abs(x), 0.5);
          break;

        case "phone":
          x = Math.tanh(x * 0.5);
          break;

        default:
          break;
      }

      outChannel[i] = x;
    }

    return true;
  }
}

registerProcessor("voice-processor", VoiceProcessor);