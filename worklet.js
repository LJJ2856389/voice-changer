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

      // 🎛️ 升级：基础音频处理
      let low = Math.tanh(x * 0.8);
      let high = x - low;

      switch(this.mode){

        case "female":
          // 👩 女声：提高高频 + 提升整体亮度
          x = high * 2.2 + low * 0.6;
          x = Math.tanh(x * 1.2);
          break;

        case "male":
          // 👨 男声：增强低频
          x = low * 1.8 + high * 0.3;
          break;

        case "robot":
          // 🤖 机器人（更明显）
          x = Math.sign(x) * Math.pow(Math.abs(x), 0.5);
          break;

        case "phone":
          // ☎ 电话音（频带限制）
          x = Math.tanh(x * 0.4);
          break;

        case "echo":
          // 🌫️ 简单回声（模拟）
          x = x + 0.3 * Math.sin(x * 10);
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