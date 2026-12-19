// Only small, serialisable data lives in the gallery's initial bundle.
// Moon, sky and rim are linear RGB irradiance, before exposure/tone mapping.
export const views=[
  {id:'square',title:'Clock square',time:14.22,zoom:1.76},
  {id:'rink',title:'Skating rink',time:19.72,zoom:1.84},
  {id:'wide',title:'Wide view',time:8.92,zoom:1.08},
]
export const looks=[
  {
    id:'sapphire',title:'Sapphire moon',
    note:'A clear blue moon picks out snowy roofs. Warm scallops of fairy lights hang from deep green branches.',
    sky:[.014,.043,.19],moon:[.061,.226,.64],rim:[.04,.19,.58],mist:[.012,.055,.24,.44],
    lamps:[1.13,.96,.86],grade:[1.06,1.1,1.13,.09],
    tree:'swag',tiers:4,width:.285,green:0x075335,bulbs:[0xffad2d,0xffe897],star:0xffcf48
  },{
    id:'silver',title:'Silver frost',
    note:'Pale, silvery light glances off the snow. Slender firs carry crystal icicles and eight-pointed stars.',
    sky:[.026,.104,.25],moon:[.32,.65,.91],rim:[.22,.65,.92],mist:[.079,.26,.51,.74],
    lamps:[.94,1.02,1.08],grade:[.96,.74,1.02,.02],
    tree:'ice',tiers:4,width:.226,green:0x175460,bulbs:[0x92e5ff,0xf5ffff],star:0xc5f7ff
  },{
    id:'embers',title:'Midnight embers',
    note:'The light falls away between buildings. Small candles flicker under the branches, with a crescent at each tip.',
    sky:[.008,.009,.08],moon:[.032,.052,.29],rim:[.069,.06,.3],mist:[.011,.009,.11,.25],
    lamps:[1.4,.81,.47],grade:[.94,1.28,1.16,.26],
    tree:'candle',tiers:3,width:.315,green:0x0d4432,bulbs:[0xff8421,0xffc94f],star:0xffb335
  },{
    id:'aurora',title:'Aurora valley',
    note:'Slow ribbons of green and blue move over the village. Pearl lights wind around the trees in spirals.',
    sky:[.009,.063,.16],moon:[.016,.37,.41],rim:[.033,.62,.51],mist:[.007,.167,.23,.59],
    lamps:[1.04,.96,.79],grade:[1.06,1.06,1.08,.13],
    tree:'spiral',tiers:4,width:.266,green:0x005445,bulbs:[0x78ffdb,0xedfff2],star:0xcffff3
  },{
    id:'rose',title:'Rose twilight',
    note:'The last pink light catches the roofs above violet shadows. Rose-gold bows sit between pairs of tiny lights.',
    sky:[.092,.031,.239],moon:[.46,.144,.31],rim:[.57,.23,.45],mist:[.256,.064,.345,.67],
    lamps:[1.18,.94,.95],grade:[1.02,1.26,.99,.14],
    tree:'bow',tiers:3,width:.295,green:0x31464e,bulbs:[0xff977d,0xffdfab],star:0xffc58d
  },{
    id:'holly',title:'Holly & gold',
    note:'Clear cobalt shadows frame a warmer, brighter village. Scarlet baubles alternate with strings of golden bulbs.',
    sky:[.019,.053,.149],moon:[.126,.203,.357],rim:[.16,.32,.66],mist:[.029,.077,.164,.38],
    lamps:[1.38,1.12,.77],grade:[1.14,.79,1.25,.08],
    tree:'bauble',tiers:3,width:.328,green:0x006326,bulbs:[0xffb635,0xffe18b],star:0xffb337
  },{
    id:'mist',title:'Snowfall',
    note:'Soft periwinkle mist scatters the lamplight. Pinpricks of ivory shine through rounded pillows of snow.',
    sky:[.102,.13,.31],moon:[.225,.36,.69],rim:[.35,.46,.99],mist:[.236,.32,.71,1.14],
    lamps:[1.08,.99,1.12],grade:[.98,1.64,.85,-.02],
    tree:'drift',tiers:3,width:.29,green:0x1b4761,bulbs:[0xffe0a7,0xfff7ce],star:0xffedc8
  },{
    id:'lantern',title:'Lantern night',
    note:'Amber lanterns nestle beneath dark, wide boughs. Patches of moonlight break through clouds onto petrol-blue snow.',
    sky:[.005,.043,.086],moon:[.052,.253,.37],rim:[.044,.31,.46],mist:[.009,.122,.155,.61],
    lamps:[1.39,.88,.52],grade:[1.12,1.19,1.09,.18],
    tree:'lantern',tiers:3,width:.319,green:0x06463b,bulbs:[0xff721c,0xffb947],star:0xff8b23
  },{
    id:'starlight',title:'Starlit velvet',
    note:'Shafts of lilac moonlight cross deep indigo snow. Golden stars and white sparks twinkle down the trees.',
    sky:[.058,.02,.206],moon:[.16,.194,.67],rim:[.28,.24,.82],mist:[.067,.034,.29,.47],
    lamps:[1.03,.97,1.06],grade:[1.03,1.28,1.09,.15],
    tree:'stars',tiers:4,width:.251,green:0x152e54,bulbs:[0xffda72,0xfff7df],star:0xffe57d
  }
] as const
export type Look=typeof looks[number]
export type View=typeof views[number]
