import type { Scene } from '../types.ts'
import AirPressure from './AirPressure.tsx'
import Electricity from './Electricity.tsx'
import FloatSink from './FloatSink.tsx'
import Gravity from './Gravity.tsx'
import Heat from './Heat.tsx'
import LightShadow from './LightShadow.tsx'
import Magnets from './Magnets.tsx'
import SimpleMachines from './SimpleMachines.tsx'
import Sound from './Sound.tsx'
import WaterPressure from './WaterPressure.tsx'
import SoundOnMars from './SoundOnMars.tsx'

export const SCENES: Record<string, Scene> = {
  magnets: { flat: Magnets, focus: ['iron', 'poles', 'compass'], label: '磁鐵、鐵釘、兩塊磁鐵和指南針 A magnet, an iron nail, two magnets and a compass' },
  'light-shadow': {
    flat: LightShadow,
    focus: ['straight', 'block', 'length'],
    label: '太陽、草地上的小孩和他的影子 The Sun, a child on the grass and the child\'s shadow',
  },
  sound: {
    flat: Sound,
    focus: ['vibration', 'travel', 'space'],
    label: '一個鼓、空氣水和岩石裡的聲波、太空裡的鈴鐺 A drum, sound waves in air, water and rock, and a bell in space',
  },
  gravity: {
    flat: Gravity,
    focus: ['fall', 'mass', 'moon'],
    label: '蘋果從樹上掉下來、地球和小球、在月球上彈跳的太空人 An apple falling from a tree, Earth and a small ball, and an astronaut bouncing on the Moon',
  },
  'float-sink': {
    flat: FloatSink,
    focus: ['float', 'shape', 'salt'],
    label: '三個水箱：浮起來的木塊、沉下去的石頭、黏土球和黏土船、淡水和鹽水裡的小船 Three water tanks: a floating block and a sinking stone, a clay ball and a clay boat, and a boat in fresh and salt water',
  },
  electricity: {
    flat: Electricity,
    focus: ['safety', 'circuit', 'power-plant'],
    label: '發電廠、電線、房子、電路和插座 A power plant, power lines, a house, a circuit and a wall socket',
  },
  'simple-machines': {
    flat: SimpleMachines,
    focus: ['lever', 'pulley', 'ramp'],
    label: '蹺蹺板、有滑輪的旗桿和斜坡 A seesaw, a flagpole with a pulley, and a ramp',
  },
  heat: {
    flat: Heat,
    focus: ['flow', 'metal', 'ice'],
    label: '桌上的金屬盤和木板，兩隻手和兩塊冰塊 A metal plate and a wooden board on a table, two hands and two ice cubes',
  },
  'air-pressure': {
    flat: AirPressure,
    focus: ['push', 'mountain', 'typhoon'],
    label: '被空氣從四面八方推的小孩、高山和山頂的瓶子、有高氣壓和颱風的天氣圖 A child pushed by air from every side, a mountain with a bottle on top, and a weather map with a high and a typhoon',
  },
  'water-pressure': {
    flat: WaterPressure,
    focus: ['deeper', 'ears', 'deep-sea'],
    label: '海的剖面：水面下的游泳的人、潛水器和海底的深海魚，越深的箭頭越大 A slice of the sea: a swimmer near the top, a submersible lower down, and a deep-sea fish on the bottom, with bigger arrows deeper down',
  },
  'sound-on-mars': {
    flat: SoundOnMars,
    focus: ['mics', 'quiet', 'slow'],
    label: '火星上的探測車和麥克風、兩個說話的太空人、地球和火星上的聲音賽跑 A rover with microphones on Mars, two astronauts talking, and a sound race on Earth and on Mars',
  },
}
