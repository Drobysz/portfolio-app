// Google fonts import
import { 
  Inter, Bagel_Fat_One, Handjet,
  Press_Start_2P, Golos_Text,
  Jersey_10,
  
} from 'next/font/google';

// Local font tool
import localFont from 'next/font/local'


// Google fonts
export const press2p = Press_Start_2P({
    weight: '400',
    subsets: ['latin']
});

export const jersey10 = Jersey_10({
	weight: "400",
});

export const handjet = Handjet({
    weight: '400',
    subsets: ['latin']
  });

export const bagel_fat_one = Bagel_Fat_One({
    weight: '400',
    subsets: ['latin'],
  });

export const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
  });

// Font of dp-carrelage.online, used by the CollaborationStagesAnimation mockup
export const golos_text = Golos_Text({
    weight: ['400', '500', '600'],
    subsets: ['latin'],
    display: 'swap',
  });


// Local fonts
export const skp59 = localFont({
  src: "./SK_P59.woff2"
});

export const avenir = localFont({
  src: "./Avenir.woff2"
});

export const impact = localFont({
  src: "./impact.woff2"
});

export const doppelganger = localFont({
  src: "./Doppelganger-Display.woff2"
});

export const tronecal = localFont({
  src: "./TRONECAL.woff2"
});