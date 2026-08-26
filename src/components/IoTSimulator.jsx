import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Zap,
  Sun,
  Wind,
  Thermometer,
  Droplets,
  Radio,
  Power,
  RotateCcw,
  Sparkles,
  Users,
  Activity,
  CheckCircle2,
} from 'lucide-react';
import { soundFx } from '../utils/audioSynth';

export default function IoTSimulator() {
  const [isOccupied, setIsOccupied] = useState(true);
  const [temperature, setTemperature] = useState(30);
  const [humidity, setHumidity] = useState(62);
  const [systemPower, setSystemPower] = useState(true);
  const [logFeed, setLogFeed] = useState([]);

  // Calculate automated device states
  const isLightOn = systemPower && isOccupied;

  let fanSpeed = 'OFF';
  let fanSpeedPct = 0;
  if (systemPower && isOccupied) {
    if (temperature < 23) {
      fanSpeed = 'OFF';
      fanSpeedPct = 0;
    } else if (temperature <= 27) {
      fanSpeed = 'LOW (50%)';
      fanSpeedPct = 50;
    } else if (temperature <= 33) {
      fanSpeed = 'MEDIUM (75%)';
      fanSpeedPct = 75;
    } else {
      fanSpeed = 'TURBO (100%)';
      fanSpeedPct = 100;
    }
  }

  // Update real-time telemetry log
  useEffect(() => {
    const time = new Date().toLocaleTimeString();
    const newLog = `[${time}] IR_OCCUPANCY=${isOccupied ? 'TRUE' : 'FALSE'} | TEMP=${temperature}°C | HUM=${humidity}% | LIGHT=${isLightOn ? 'ON' : 'OFF'} | FAN=${fanSpeed}`;
    setLogFeed((prev) => [newLog, ...prev.slice(0, 5)]);
  }, [isOccupied, temperature, humidity, systemPower]);

  const handleOccupancyToggle = () => {
    soundFx.playClick();
    setIsOccupied(!isOccupied);
  };

  const handleTempChange = (val) => {
    setTemperature(Number(val));
  };

  const handleReset = () => {
    soundFx.playClick();
    setIsOccupied(true);
    setTemperature(28);
    setHumidity(55);
    setSystemPower(true);
  };

  return (
    <section id="simulation" className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto scroll-mt-20" data-section="Simulation">
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#57E8C9] tracking-wider uppercase">
          <span className="w-6 h-[1px] bg-[#57E8C9]" />
          <span>// 04. Live Hardware Sandbox</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EDF4F8] flex items-center gap-3">
          <span>IoT Smart Classroom Simulator</span>
          <span className="text-xs font-mono text-[#57E8C9] bg-[#57E8C9]/10 px-2.5 py-1 rounded-full border border-[#57E8C9]/30">
            LIVE INTERACTIVE DEMO
          </span>
        </h2>
        <p className="text-base sm:text-lg text-[#8E9EA9] max-w-3xl">
          Test the exact microcontroller logic and sensor automation rules of my IoT Smart Classroom project right in your browser.
        </p>
      </div>

      {/* Simulator Container */}
      <div className="bg-[#0B1017]/90 backdrop-blur-xl border border-[#1E2E42] rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
        {/* Top Hardware Device Bar */}
        <div className="bg-[#0E1520] border-b border-[#1A283A] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#57E8C9] animate-ping" />
              <span className="font-bold text-[#57E8C9]">ESP8266_NODE_01</span>
            </div>
            <span className="text-[#505F6C]">|</span>
            <span className="text-[#8E9EA9] hidden sm:inline">Firmware: SmartClassroom_v1.4.ino</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[#8E9EA9] flex items-center gap-1.5 text-[11px]">
              <Radio className="w-3.5 h-3.5 text-[#57E8C9]" />
              <span>Firebase RTDB: Connected</span>
            </span>
            <button
              onClick={handleReset}
              onMouseEnter={() => soundFx.playHover()}
              className="px-2.5 py-1 rounded bg-[#141E2B] hover:bg-[#1E2D3E] text-[#8E9EA9] hover:text-[#EDF4F8] text-[11px] transition-all flex items-center gap-1"
              title="Reset parameters"
              data-cursor="RESET"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Main Simulator Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Virtual Classroom Visualizer */}
          <div className="lg:col-span-7 space-y-6">
            {/* Visual Classroom Canvas Card */}
            <div
              className={`relative rounded-xl border p-6 sm:p-8 transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[300px] ${
                isLightOn
                  ? 'bg-gradient-to-br from-[#121E2C] via-[#0E1824] to-[#0A1017] border-[#57E8C9]/40 shadow-[0_0_35px_rgba(87,232,201,0.15)]'
                  : 'bg-[#080C11] border-[#182330]'
              }`}
            >
              {/* Ceiling Light Glow Effect */}
              {isLightOn && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-radial from-[#57E8C9]/25 to-transparent pointer-events-none rounded-full blur-2xl animate-pulse-slow" />
              )}

              {/* Classroom Status Top Row */}
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      isOccupied ? 'bg-[#57E8C9]' : 'bg-[#505F6C]'
                    }`}
                  />
                  <span className="font-mono text-xs uppercase tracking-wider font-bold text-[#EDF4F8]">
                    {isOccupied ? 'Room Status: Occupied (Active)' : 'Room Status: Vacant (Power Saving)'}
                  </span>
                </div>

                <div className="text-[11px] font-mono px-2 py-1 rounded bg-[#0E1520] border border-[#1E2D3E] text-[#8E9EA9]">
                  Energy Mode: <span className="text-[#57E8C9] font-bold">{isOccupied ? 'AUTO-ACTIVE' : 'ECO-SLEEP'}</span>
                </div>
              </div>

              {/* Central Actuators Representation */}
              <div className="grid grid-cols-2 gap-4 my-6 relative z-10">
                {/* Actuator 1: Smart Lighting Relay */}
                <div
                  className={`p-4 rounded-xl border transition-all ${
                    isLightOn
                      ? 'bg-[#57E8C9]/10 border-[#57E8C9]/50 shadow-[0_0_20px_rgba(87,232,201,0.2)]'
                      : 'bg-[#0E1520]/60 border-[#1A2636]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-[#8E9EA9]">Light Relay (Relay #1)</span>
                    <Sun
                      className={`w-5 h-5 transition-all ${
                        isLightOn ? 'text-[#57E8C9] animate-pulse' : 'text-[#415162]'
                      }`}
                    />
                  </div>
                  <div className="font-heading font-bold text-xl text-[#EDF4F8]">
                    {isLightOn ? '💡 ILLUMINATED' : '🌙 SLEEP / OFF'}
                  </div>
                  <p className="text-[11px] font-mono text-[#6B7D90] mt-1">
                    {isLightOn ? 'Occupancy detected via IR sensor' : 'Zero motion detected for > 60s'}
                  </p>
                </div>

                {/* Actuator 2: Smart Speed Fan Relay */}
                <div
                  className={`p-4 rounded-xl border transition-all ${
                    fanSpeed !== 'OFF'
                      ? 'bg-[#E58E4E]/10 border-[#E58E4E]/50 shadow-[0_0_20px_rgba(229,142,78,0.2)]'
                      : 'bg-[#0E1520]/60 border-[#1A2636]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-[#8E9EA9]">Fan Relay (PWM Output)</span>
                    <Wind
                      className={`w-5 h-5 transition-all ${
                        fanSpeed !== 'OFF'
                          ? 'text-[#E58E4E] animate-spin'
                          : 'text-[#415162]'
                      }`}
                      style={{
                        animationDuration:
                          fanSpeedPct === 100
                            ? '0.4s'
                            : fanSpeedPct === 75
                            ? '0.8s'
                            : fanSpeedPct === 50
                            ? '1.2s'
                            : '0s',
                      }}
                    />
                  </div>
                  <div className="font-heading font-bold text-xl text-[#EDF4F8]">
                    {fanSpeed !== 'OFF' ? `🌀 ${fanSpeed}` : '⏸️ OFF (IDLE)'}
                  </div>
                  <p className="text-[11px] font-mono text-[#6B7D90] mt-1">
                    {fanSpeed !== 'OFF'
                      ? `Speed modulated for ${temperature}°C`
                      : isOccupied
                      ? `Temp (${temperature}°C) < 23°C threshold`
                      : 'Room vacant — motor powered down'}
                  </p>
                </div>
              </div>

              {/* Bottom Real-time Stream Terminal */}
              <div className="bg-[#070A0E]/90 border border-[#162230] rounded-lg p-3 font-mono text-[11px] text-[#57E8C9] space-y-1 relative z-10">
                <div className="text-[10px] text-[#505F6C] uppercase flex items-center justify-between">
                  <span>ESP8266 Live Event Stream</span>
                  <span className="flex items-center gap-1 text-[#57E8C9]">
                    <Activity className="w-3 h-3 animate-pulse" /> 10 Hz
                  </span>
                </div>
                <div className="text-[#8E9EA9] truncate">{logFeed[0] || 'Awaiting sensor tick...'}</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Hardware Control Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#0E1520] border border-[#1E2D3E] p-6 rounded-xl space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-[#1A283A]">
                <span className="font-mono text-xs uppercase tracking-wider font-bold text-[#EDF4F8] flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#57E8C9]" />
                  Sensor Input Controls
                </span>
                <span className="text-[11px] font-mono text-[#57E8C9]">INTERACTIVE</span>
              </div>

              {/* Sensor Control 1: Occupancy Trigger */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#8E9EA9] flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#57E8C9]" />
                    PIR / IR Motion Sensor:
                  </span>
                  <span
                    className={`font-bold ${
                      isOccupied ? 'text-[#57E8C9]' : 'text-[#6B7D90]'
                    }`}
                  >
                    {isOccupied ? 'PERSON DETECTED' : 'VACANT'}
                  </span>
                </div>

                <button
                  onClick={handleOccupancyToggle}
                  onMouseEnter={() => soundFx.playHover()}
                  className={`w-full py-2.5 px-4 rounded-lg font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isOccupied
                      ? 'bg-[#57E8C9]/20 border border-[#57E8C9] text-[#57E8C9] shadow-[0_0_15px_rgba(87,232,201,0.2)]'
                      : 'bg-[#141E2B] border border-[#223347] text-[#8E9EA9] hover:text-[#EDF4F8]'
                  }`}
                  data-cursor="TOGGLE"
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{isOccupied ? 'Simulate Person Exit' : 'Simulate Person Entry'}</span>
                </button>
              </div>

              {/* Sensor Control 2: Temperature Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#8E9EA9] flex items-center gap-1.5">
                    <Thermometer className="w-4 h-4 text-[#E58E4E]" />
                    DHT11 Temperature:
                  </span>
                  <span className="font-bold text-[#E58E4E]">{temperature}°C</span>
                </div>

                <input
                  type="range"
                  min="18"
                  max="42"
                  step="1"
                  value={temperature}
                  onChange={(e) => handleTempChange(e.target.value)}
                  className="w-full h-2 bg-[#172332] rounded-lg appearance-none cursor-pointer accent-[#E58E4E]"
                />

                <div className="flex justify-between text-[10px] font-mono text-[#505F6C]">
                  <span>18°C (Cool)</span>
                  <span>26°C (Optimal)</span>
                  <span>42°C (Hot)</span>
                </div>
              </div>

              {/* Sensor Control 3: Humidity Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#8E9EA9] flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-[#57E8C9]" />
                    DHT11 Humidity:
                  </span>
                  <span className="font-bold text-[#57E8C9]">{humidity}%</span>
                </div>

                <input
                  type="range"
                  min="20"
                  max="90"
                  step="1"
                  value={humidity}
                  onChange={(e) => setHumidity(Number(e.target.value))}
                  className="w-full h-2 bg-[#172332] rounded-lg appearance-none cursor-pointer accent-[#57E8C9]"
                />

                <div className="flex justify-between text-[10px] font-mono text-[#505F6C]">
                  <span>20% (Dry)</span>
                  <span>55% (Normal)</span>
                  <span>90% (Humid)</span>
                </div>
              </div>

              {/* Circuit Logic Callout */}
              <div className="p-3.5 rounded-lg bg-[#070A0E] border border-[#1A283A] text-xs font-mono space-y-1.5">
                <div className="text-[#57E8C9] font-semibold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Embedded Microcontroller Rules:
                </div>
                <ul className="text-[#8E9EA9] text-[11px] space-y-1 pl-1 list-disc list-inside">
                  <li>If IR motion == 0, shut off light &amp; fan after timeout.</li>
                  <li>If IR motion == 1, engage light relay immediately.</li>
                  <li>Modulate fan PWM dynamically based on DHT11 reading.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
