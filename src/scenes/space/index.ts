import { lazy } from 'react'
import SoundOnMars from './SoundOnMars.tsx'
import type { Scene } from '../types.ts'
import Mars from './Mars.tsx'
import Rocket from './Rocket.tsx'
import SolarSystem from './SolarSystem.tsx'
import SpaceStation from './SpaceStation.tsx'
import Stars from './Stars.tsx'
import TheMoon from './TheMoon.tsx'
import Comets from './Comets.tsx'
import SpaceFood from './SpaceFood.tsx'
import SpaceSleep from './SpaceSleep.tsx'
import SpaceToilet from './SpaceToilet.tsx'
import SpaceExercise from './SpaceExercise.tsx'
import Spacesuit from './Spacesuit.tsx'
import SpaceClean from './SpaceClean.tsx'
import SpaceWriting from './SpaceWriting.tsx'
import Rovers from './Rovers.tsx'
import ReusableRocket from './ReusableRocket.tsx'
import SaturnRings from './SaturnRings.tsx'
import SolarEclipse from './SolarEclipse.tsx'
import SpaceTelescopes from './SpaceTelescopes.tsx'
import AlienLife from './AlienLife.tsx'
import RoundEarth from './RoundEarth.tsx'

export const SCENES: Record<string, Scene> = {
  'solar-system': {
    flat: SolarSystem,
    deep: lazy(() => import('./SolarSystem3D.tsx')),
    focus: ['sun', 'earth', 'mercury'],
    label: '太陽、水星和地球 The Sun, Mercury and Earth',
  },
  'the-moon': { flat: TheMoon, focus: ['light', 'craters', 'astronaut'], label: '月亮和太陽 The Moon and the Sun' },
  mars: { flat: Mars, focus: ['dust', 'volcano', 'rover'], label: '火星上的火山和探測車 A volcano and a rover on Mars' },
  stars: { flat: Stars, focus: ['sun', 'far', 'sizes'], label: '太陽和夜空裡的星星 The Sun and the stars in the night sky' },
  'space-station': {
    flat: SpaceStation,
    focus: ['orbit', 'crew', 'panels'],
    label: '繞著地球飛的國際太空站 The International Space Station above Earth',
  },
  rocket: {
    flat: Rocket,
    focus: ['push', 'oxygen', 'satellite'],
    label: '發射台上的火箭、太空裡的火箭和衛星 A rocket on a launch pad, in space, and letting out a satellite',
  },
  comets: { flat: Comets, focus: ['snowball', 'tail', 'halley'], label: '彗星和太陽 A comet and the Sun' },
  'space-food': {
    flat: SpaceFood,
    focus: ['tortilla', 'drinks', 'taste'],
    label: '太空站裡吃飯的太空人 An astronaut eating on the space station',
  },
  'space-sleep': {
    flat: SpaceSleep,
    focus: ['bag', 'room', 'sunrise'],
    label: '太空站裡睡在睡袋裡的太空人 An astronaut asleep in a sleeping bag on the space station',
  },
  'space-toilet': {
    flat: SpaceToilet,
    focus: ['air', 'water', 'stall'],
    label: '太空站裡的廁所和淨水機 The toilet and the water machine on the space station',
  },
  'space-exercise': {
    flat: SpaceExercise,
    focus: ['body', 'time', 'machines'],
    label: '太空站健身房裡在跑步機上跑步的太空人 An astronaut running on a treadmill in the space station\'s gym',
  },
  spacesuit: {
    flat: Spacesuit,
    focus: ['spacecraft', 'air', 'shield'],
    label: '太空漫步時穿著太空衣的太空人 An astronaut in a spacesuit on a spacewalk',
  },
  'space-clean': {
    flat: SpaceClean,
    focus: ['teeth', 'hair', 'shower'],
    label: '太空站裡刷牙、洗頭、擦身體的太空人 An astronaut brushing teeth, washing hair and washing with a cloth on the space station',
  },
  'space-writing': {
    flat: SpaceWriting,
    focus: ['pen', 'pencil', 'spacepen'],
    label: '太空站裡的原子筆、鉛筆和太空筆 A ballpoint pen, a pencil and a space pen on the space station',
  },
  'mars-rover': {
    flat: Rovers,
    focus: ['wheels', 'power', 'distance'],
    label: '火星上的毅力號和機會號 The rovers Perseverance and Opportunity on Mars',
  },
  'reusable-rocket': {
    flat: ReusableRocket,
    focus: ['landing', 'reuse', 'catch'],
    label: '降落在船上的火箭，和被發射塔接住的火箭 A rocket landing on a ship, and one caught by its tower',
  },
  'saturn-rings': { flat: SaturnRings, focus: ['ice', 'thin', 'others'], label: '土星和它的光環 Saturn and its rings' },
  'solar-eclipse': {
    flat: SolarEclipse,
    focus: ['line-up', 'same-size', 'safe'],
    label: '太陽、月亮和地球排成一直線 The Sun, the Moon and Earth in a line',
  },
  'sound-on-mars': {
    flat: SoundOnMars,
    focus: ['mics', 'quiet', 'slow'],
    label: '火星上的探測車和麥克風、兩個說話的太空人、地球和火星上的聲音賽跑 A rover with microphones on Mars, two astronauts talking, and a sound race on Earth and on Mars',
  },
  'space-telescopes': {
    flat: SpaceTelescopes,
    focus: ['air', 'mirror', 'shield'],
    label: '哈伯在地球上空，韋伯在更遠的太空 Hubble above Earth, Webb much farther away',
  },
  'alien-life': {
    flat: AlienLife,
    focus: ['europa', 'mars', 'far-planets'],
    label: '科學家找生命的地方：切開的木衛二（冰下面有海）、有古老湖床和探測車的火星、繞著遠方星星轉的行星和望遠鏡 Where scientists look for life: Europa cut open with an ocean under its ice, Mars with an old lake bed and a rover, and planets going round a far star, with a telescope',
  },
  'round-earth': {
    flat: RoundEarth,
    focus: ['gravity', 'asteroid', 'spin'],
    label: '大大的圓地球和一顆小小的、凹凸不平的小行星，重力從每一邊往地球中心拉 A big round Earth and a small lumpy asteroid, with gravity pulling in from every side to the Earth\'s centre',
  },
}
