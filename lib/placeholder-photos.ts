import { CLOUDINARY_CLOUD } from "@/lib/media";

/**
 * PLACEHOLDER PHOTOS — temporary, until TheTripi sends their own trip photos.
 *
 * Openly licensed photos from Wikimedia Commons (credits below and on /photo-credits),
 * copied to our Cloudinary under thetripi/placeholders/. They only show where a
 * destination or trip has no image of its own: as soon as the admin uploads a real
 * photo, that one is used instead. Remove this file once every trip has real photos.
 */
export type PlaceholderPhoto = {
  src: string;
  place: string;
  credit: string;
  license: string;
  source: string;
};

const url = (id: string) =>
  `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/image/upload/thetripi/placeholders/${id}.jpg`;

const P = {
  manaliValley: {
    src: url("himachal-manali-valley"),
    place: "Manali",
    credit: "Blvo",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Manali_jan.jpg",
  },
  manaliPeaks: {
    src: url("himachal-manali-peaks"),
    place: "Manali",
    credit: "Adam Jones",
    license: "CC BY-SA 2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:1_Mountain_Vista_scenic_view_from_Drifter%27s_Inn_Manali_Himachal_Pradesh_India_2016.jpg",
  },
  solang: {
    src: url("himachal-solang-road"),
    place: "On the way to Solang Valley",
    credit: "Gayatri Priyadarshini",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Dhauladhar_view_on_the_way_to_solang_valley.jpg",
  },
  dharamshala: {
    src: url("himachal-dharamshala"),
    place: "Dharamshala, Kangra",
    credit: "Gili Chupak",
    license: "CC BY-SA 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Dharamsala_India.jpg",
  },
  jibhi: {
    src: url("himachal-jibhi-sarosar"),
    place: "Sarosar lake, Jibhi",
    credit: "Phototraveller1",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Jibhi_Sarosar_lake_and_temple_01.jpg",
  },
  shimla: {
    src: url("himachal-shimla-christ-church"),
    place: "Christ Church, Shimla",
    credit: "ShashankSharma2511",
    license: "CC BY 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Christ_Church,_Shimla.jpg",
  },
  kedarnath: {
    src: url("uttarakhand-kedarnath-temple"),
    place: "Kedarnath temple",
    credit: "Nehasnaps0306",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Kedarnath_temple_in_uttarakhand.jpg",
  },
  chopta: {
    src: url("uttarakhand-chopta-meadow"),
    place: "Chopta meadows",
    credit: "Alok Prasad",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Chopta-Bugyal1.jpg",
  },
  nainital: {
    src: url("uttarakhand-nainital-boats"),
    place: "Naini Lake, Nainital",
    credit: "Sanjoy Ghosh",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Boats_on_the_Lake.jpg",
  },
  rishikesh: {
    src: url("uttarakhand-rishikesh"),
    place: "Lakshman Jhula, Rishikesh",
    credit: "Kaustubh Nayyar",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg",
  },
  haridwar: {
    src: url("uttarakhand-haridwar-aarti"),
    place: "Ganga aarti, Haridwar",
    credit: "pavankunar",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ganga_aarti_haridwar_01.jpg",
  },
  mussoorie: {
    src: url("uttarakhand-mussoorie-dusk"),
    place: "Himalayas at dusk from Mussoorie",
    credit: "Nagesh Kamath",
    license: "CC BY-SA 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Himalayas_at_dusk_from_Mussoorie,_Uttarakhand.jpg",
  },
} satisfies Record<string, PlaceholderPhoto>;

/** Keyed by destination slug or trip slug. First photo is the one shown when there is no slideshow. */
const BY_SLUG: Record<string, PlaceholderPhoto[]> = {
  // Destinations
  "himachal-pradesh": [P.manaliValley, P.shimla, P.jibhi, P.solang, P.dharamshala, P.manaliPeaks],
  uttarakhand: [P.kedarnath, P.nainital, P.chopta, P.haridwar, P.mussoorie, P.rishikesh],
  // Trips (photos of the places each itinerary stays in)
  "full-on-himachal": [P.manaliPeaks, P.shimla, P.dharamshala],
  "chalo-pahadon-mein": [P.jibhi, P.manaliValley, P.solang],
  "yolo-in-himachal": [P.shimla, P.manaliValley],
  "dil-se-manali": [P.manaliValley, P.solang],
  "weekend-at-manali": [P.solang, P.manaliPeaks],
  "magical-himachal": [P.manaliPeaks, P.shimla],
  "kedarnath-tungnath-chopta": [P.kedarnath, P.chopta, P.haridwar],
  "the-uttarakhand-tour": [P.nainital, P.mussoorie, P.haridwar],
  "auli-weekend": [P.chopta, P.mussoorie],
};

export function placeholderPhotos(slug?: string | null): PlaceholderPhoto[] {
  return (slug && BY_SLUG[slug]) || [];
}

/** Every placeholder once, for the credits page. */
export const ALL_PLACEHOLDER_PHOTOS: PlaceholderPhoto[] = Object.values(P);
