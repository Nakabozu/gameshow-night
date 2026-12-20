import rCDBL from "$lib/audio/Christmas2026/Reverse Christmas Done Be Late.wav";
import sCDBL from "$lib/audio/Christmas2026/sloraC_Christmas_Dont_Be_Late.wav";
import rDYWBAS from "$lib/audio/Christmas2026/Reverse Do you wanna build a snowman.wav";
import sDYWBAS from "$lib/audio/Christmas2026/sloraC_Want_build_snowman.wav";
import rIHABC from "$lib/audio/Christmas2026/Reverse Ill have a blue christmas.wav";
import sIHABC from "$lib/audio/Christmas2026/sloraC_Blue_Christmas.wav";
import rKK from "$lib/audio/Christmas2026/Reverse Kad Katan.wav";
import rSCICTT from "$lib/audio/Christmas2026/Reverse Santa Clause is Coming to Town.wav";
import sSCICTT from "$lib/audio/Christmas2026/sloraC_Santa_Coming_To_Town.wav";
import rWWYAMC from "$lib/audio/Christmas2026/Reverse We wish you a merry christmas.wav";
import sWWYAMC from "$lib/audio/Christmas2026/sloraC_Wish_you_Merry_Christmas.wav";

import iwD from "$lib/images/Christmas2026/I_want_Dan.png";
import iwT from "$lib/images/Christmas2026/I_want_Tanya.png";
import iwZ from "$lib/images/Christmas2026/I_want_Zuzu.png";
import iwM from "$lib/images/Christmas2026/I_want_Melinda.png";
import iwG from "$lib/images/Christmas2026/I_want_Ghost.png";

import ciGQ from "$lib/images/Christmas2026/CI_Grinch_Q.jpg";
import ciGA from "$lib/images/Christmas2026/CI_Grinch_A.jpg";
import ciHQ from "$lib/images/Christmas2026/CI_Heatmiser_Q.jpg";
import ciHA from "$lib/images/Christmas2026/CI_Heatmiser_A.jpg";
import ciRQ from "$lib/images/Christmas2026/CI_Rudolph_Q.jpg";
import ciRA from "$lib/images/Christmas2026/CI_Rudolph_A.jpg";
import ciGizQ from "$lib/images/Christmas2026/CI_Gizmo_Q.jpg";
import ciGizA from "$lib/images/Christmas2026/CI_Gizmo_A.jpg";
import ciJQ from "$lib/images/Christmas2026/CI_Jonas_Q.jpg";
import ciJA from "$lib/images/Christmas2026/CI_Jonas_A.jpg";

import ddMonkee from "$lib/images/Christmas2026/DD_Monkee.png";
import ddMerman from "$lib/images/Christmas2026/DD_Merman.png";
import ddShriveledSanta from "$lib/images/Christmas2026/DD_Shriveled_Santa.png";
import ddBabyToe from "$lib/images/Christmas2026/DD_Baby_Toe.png";
import ddCrocTree from "$lib/images/Christmas2026/DD_Croc_Tree.png";

import mmmLSN from "$lib/audio/Christmas2025/Mini_Little_Saint_Nick.mp3";
import termiteSmile from "$lib/images/Christmas2024/YouHaveTermitesInYourSmile.webp";

import "$lib/typeDefs";

/** @type {string[]} */
export const christmas2026Topics = [
    "🎵sloraC🎶", // I sang Christmas carols backwards.  You guess what they are!
    "Uwah~! So Christmas!", // Anime with a Christmas episode!
    // "All I want for Christmas", // Things our friends said "I want" to in chat
    "Christmas Icons", // The most iconic part of a Christmas character. You name who they are!
    "Splendoronyms", // A list of iconic Christmas themed oronyms
    "Dark Decorations", // Describe the silhouette of the ornament
    "Holiday Potpourri", // A collection of various holiday-themed questions
];

/**
 * @type {{questionProps: ScreenData, answerProps: ScreenData}[]}
 */
export const christmas2026Cards = [
    /////////////////////////////////////
    // #endregion                      //
    // #region 🎵sloraC🎶 (Easy Mode) //
    /////////////////////////////////////
    // {
    //     questionProps: {
    //         headerText: "Name the tune I tried to sing in reverse!",
    //         audioSrc: sWWYAMC,
    //     },
    //     answerProps: {
    //         headerText: "We Wish You a Merry Christmas",
    //         audioSrc: rWWYAMC,
    //     },
    // },
    // {
    //     questionProps: {
    //         headerText: "Name the tune I tried to sing in reverse!",
    //         audioSrc: sIHABC,
    //     },
    //     answerProps: {
    //         headerText: "I'll Have a Blue Christmas",
    //         audioSrc: rIHABC,
    //     },
    // },
    // {
    //     questionProps: {
    //         headerText: "Name the tune I tried to sing in reverse!",
    //         audioSrc: sSCICTT,
    //     },
    //     answerProps: {
    //         headerText: "Santa Clause is Coming to Town",
    //         audioSrc: rSCICTT,
    //     },
    // },
    // {
    //     questionProps: {
    //         headerText: "Name the tune I tried to sing in reverse!",
    //         audioSrc: sCDBL,
    //     },
    //     answerProps: {
    //         headerText: "Christmas Don't Be Late (The Chipmunk Song)",
    //         audioSrc: rCDBL,
    //     },
    // },
    // {
    //     questionProps: {
    //         headerText: "Name the tune I tried to sing in reverse!",
    //         audioSrc: sDYWBAS,
    //     },
    //     answerProps: {
    //         headerText: "Do You Want to Build a Snowman?",
    //         audioSrc: rDYWBAS,
    //     },
    // },
    ///////////////////////////////
    // #endregion                //
    // #region 🎵sloraC🎶       //
    ///////////////////////////////
    {
        questionProps: {
            headerText: "Name the tune I tried to sing in reverse!",
            audioSrc: sWWYAMC,
        },
        answerProps: {
            headerText: "We Wish You a Merry Christmas",
            audioSrc: rWWYAMC,
        },
    },
    {
        questionProps: {
            headerText: "Name the tune I tried to sing in reverse!",
            audioSrc: sIHABC,
        },
        answerProps: {
            headerText: "I'll Have a Blue Christmas",
            audioSrc: rIHABC,
        },
    },
    {
        questionProps: {
            headerText: "Name the tune I tried to sing in reverse!",
            audioSrc: sSCICTT,
        },
        answerProps: {
            headerText: "Santa Clause is Coming to Town",
            audioSrc: rSCICTT,
        },
    },
    {
        questionProps: {
            headerText: "Name the tune I tried to sing in reverse!",
            audioSrc: sCDBL,
        },
        answerProps: {
            headerText: "Christmas Don't Be Late (The Chipmunk Song)",
            audioSrc: rCDBL,
        },
    },
    {
        questionProps: {
            headerText: "Name the tune I tried to sing in reverse!",
            audioSrc: sDYWBAS,
        },
        answerProps: {
            headerText: "Do You Want to Build a Snowman?",
            audioSrc: rDYWBAS,
        },
    },

    //////////////////////////////////
    // #endregion                   //
    // #region Uwah~! So Christmas! //
    //////////////////////////////////
    {
        questionProps: {
            headerText: "Name the Anime!",
            bodyText:
                "Bonus points if you can name the episode number or episode title!",
            zoomOutImageData: {
                imageSrc:
                    "https://readysteadycut.com/wp-content/smush-webp/2018/12/AAAABamWJxF4-V379YPgk36hEqGyAbSzcSFUV4bcXpgClU42ZxAh3Nkq7qX588hO-HtqFnCNzrhh99bPoho05uXaK6PXnPz7vQzXCmHohIlSaJTBWmg90Y5Z1L-KO31D0W01ARFbEn9wXg-1024x576.jpg.webp",
                startingY: 0,
                startingX: 99,
                startingZoom: 390,
            },
        },
        answerProps: {
            headerText: "Aggretsuko!",
            bodyText:
                "Episode 11: We wish you a metal Christmas! (technically a standalone Christmas special, but the 11th episode of the series released)",
            videoSrc:
                "https://www.youtube.com/embed/emDp6TS5p-o?si=jfagkw8ziUIaHgnJ",
            startTime: 103,
        },
    },
    {
        questionProps: {
            headerText: "Name the Anime!",
            bodyText:
                "Bonus points if you can name the episode number or episode title!",
            zoomOutImageData: {
                imageSrc: "https://i.redd.it/ccpjempwts8e1.jpeg",
                startingX: 660,
                startingY: 200,
                startingZoom: 550,
            },
        },
        answerProps: {
            headerText: "My Hero Macadamia",
            bodyText: "Episode 101: Have a Merry Christmas!",
            videoSrc:
                "https://www.youtube.com/embed/g1iznZKK608?si=U1nhJvivGA3a3pLm",
            startTime: 30,
        },
    },
    {
        questionProps: {
            headerText: "Name the Anime!",
            bodyText:
                "Bonus points if you can name the episode number or episode title!",
            zoomOutImageData: {
                imageSrc:
                    "https://gugimages.s3.us-east-2.amazonaws.com/wp-content/uploads/2017/12/22111246/K-ON.full_.380851.jpg",
                startingY: 900,
                startingX: 210,
                startingZoom: 775,
            },
        },
        answerProps: {
            headerText: "K-ON!",
            bodyText: "Episode 7: Christmas!",
            videoSrc:
                "https://www.youtube.com/embed/jql7oFqwwD8?si=IZvKYkNG5MTiZuzY",
        },
    },
    {
        questionProps: {
            headerText: "Name the Anime!",
            bodyText:
                "Bonus points if you can name the episode number or episode title!",
            zoomOutImageData: {
                imageSrc:
                    "https://theafictionado.wordpress.com/wp-content/uploads/2016/11/toradora_screenshot_0089.jpg",
                startingX: 1100,
                startingY: 1500,
                startingZoom: 470,
            },
        },
        answerProps: {
            headerText: "Toradora!",
            bodyText:
                "Episode 17: Mercury Retrogrades at Christmas, Episode 18: Under the Fir Tree, Episode 19: Christmas Eve Festival",
            videoSrc:
                "https://www.youtube.com/embed/rW4dOnXebhE?si=xDn8IYS2ltv0Czar",
            startTime: 25,
        },
    },
    {
        questionProps: {
            headerText: "Name the Anime!",
            bodyText:
                "Bonus points if you can name the episode number or episode title!",
            zoomOutImageData: {
                imageSrc: "https://i.redd.it/g3dys6d1pk781.jpg",
                startingX: 347,
                startingY: 25,
                startingZoom: 300,
            },
        },
        answerProps: {
            headerText: "Sword Art Online",
            bodyText: "Episode 3: Red-Nosed Reindeer",
            videoSrc:
                "https://www.youtube.com/embed/6Yi_fL_TH30?si=KOd4WF8SprBPxAR-",
            startTime: 12,
        },
    },
    // //////////////////////////////////////
    // // #endregion                       //
    // // #region All I want for Christmas //
    // //////////////////////////////////////
    // {
    //     questionProps: {
    //         headerText: "Which Trash Gang Member said the following:",
    //         bodyText:
    //             "Y'all I wanted to read Anna Karenina because I've seen a lot of people say it's their favorite book but I've been listening a detailed description of some peasants mowing grass for 45 minutes.",
    //     },
    //     answerProps: {
    //         headerText: "Zuzu!",
    //         imageSrc: iwZ,
    //     },
    // },
    // {
    //     questionProps: {
    //         headerText: "Which Trash Gang Member said the following:",
    //         bodyText: "I want combat. The house is meaningless to me.",
    //     },
    //     answerProps: {
    //         headerText: "Ghost!",
    //         bodyText: "Talking about additions to Love and Deepspace",
    //         imageSrc: iwG,
    //     },
    // },
    // {
    //     questionProps: {
    //         headerText: "Which Trash Gang Member said the following:",
    //         bodyText: "I want to get murdered with my friends",
    //     },
    //     answerProps: {
    //         headerText: "Tanya!",
    //         bodyText: 'In response to playing the "Scream 7" quest in Discord',
    //         imageSrc: iwT,
    //     },
    // },
    // {
    //     questionProps: {
    //         headerText: "Which Trash Gang Member said the following:",
    //         bodyText: "no I want to give Stuart a crisis",
    //     },
    //     answerProps: {
    //         headerText: "Melinda!",
    //         bodyText: "In response to how weird Stuart Little is",
    //         imageSrc: iwM,
    //     },
    // },
    // {
    //     questionProps: {
    //         headerText: "Which Trash Gang Member said the following:",
    //         bodyText:
    //             "I want to get splashed with the water and see if I can eat when the chairs are shaking 😂",
    //     },
    //     answerProps: {
    //         headerText: "Daniel!",
    //         bodyText: "In response to the 4DX showing of Zootopia 2",
    //         imageSrc: iwD,
    //     },
    // },
    /////////////////////////////
    // #endregion              //
    // #region Christmas Icons //
    /////////////////////////////
    {
        questionProps: {
            headerText: "Who has this iconic heart?",
            imageSrc: ciGQ,
        },
        answerProps: {
            headerText: "It's the Grinch!",
            imageSrc: ciGA,
        },
    },
    {
        questionProps: {
            headerText: "Who's is this?",
            imageSrc: ciRQ,
        },
        answerProps: {
            headerText: "It's Rudolph!",
            imageSrc: ciRA,
        },
    },
    {
        questionProps: {
            headerText: "Who has this iconic hair?",
            imageSrc: ciHQ,
        },
        answerProps: {
            headerText: "It's Mr. Heat Miser!",
            imageSrc: ciHA,
        },
    },
    {
        questionProps: {
            headerText: "Who has these iconic ears?",
            imageSrc: ciGizQ,
        },
        answerProps: {
            headerText: "It's Gizmo!",
            imageSrc: ciGizA,
        },
    },
    {
        questionProps: {
            headerText: "Who has these iconic faces?",
            imageSrc: ciJQ,
        },
        answerProps: {
            headerText: "It's The Jonas Brothers!",
            imageSrc: ciJA,
        },
    },

    ////////////////////////////
    // #endregion             //
    // #region Splendoronyms //
    ////////////////////////////
    {
        questionProps: {
            headerText: "Guess this Splendorous Oronym!",
            bodyText: "Ball hum bug",
        },
        answerProps: {
            headerText: "Bah humbug",
            bodyText: "Ball hum bug",
            videoSrc:
                "https://www.youtube.com/embed/34w8xqFz3eU?si=zDfMouyGcwKLxpsE",
            startTime: 14,
        },
    },
    {
        questionProps: {
            headerText: "Guess this Splendorous Oronym!",
            bodyText: "Crisp mess chi ear",
        },
        answerProps: {
            headerText: "Christmas Cheer",
            bodyText: "Crisp mess chi ear",
            videoSrc:
                "https://www.youtube.com/embed/tsRB99-Rcjs?si=qBOpxX1KnaNM4D_q",
            startTime: 4,
        },
    },
    {
        questionProps: {
            headerText: "Guess this Splendorous Oronym!",
            bodyText: "Yule suture I lout",
        },
        answerProps: {
            headerText: "You'll shoot your eye out!",
            bodyText: "Yule suture I lout",
            videoSrc:
                "https://www.youtube.com/embed/mrAwb9ptu9U?si=TFPElkND4AddCnFP",
            startTime: 18,
        },
    },
    {
        questionProps: {
            headerText: "Guess this Splendorous Oronym!",
            bodyText: "Ann and gel guesses swings",
        },
        answerProps: {
            headerText: "An Angel Gets His Wings",
            bodyText: "Ann and gel guesses swings",
            videoSrc:
                "https://www.youtube.com/embed/OfUV-F9jFro?si=_ttU0g7OlLAi1xbn",
            startTime: 95,
        },
    },
    {
        questionProps: {
            headerText: "Guess this Splendorous Oronym!",
            bodyText: "Gall bell lesses envy ron",
        },
        answerProps: {
            headerText: "God bless us, everyone",
            bodyText: "Gall bell lesses envy ron",
            videoSrc:
                "https://www.youtube.com/embed/CC_lwk0UCe4?si=GRcKQCGflJYIBoev",
            startTime: 111,
        },
    },
    /////////////////////////////////
    // #endregion                  //
    // #region Dark Decorations //
    /////////////////////////////////
    {
        questionProps: {
            headerText: "What is this ornament?",
            imageSrc: ddMerman,
        },
        answerProps: {
            headerText: "A religious merman holding a swaddled baby",
            imageSrc:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQholYCV_QiO4-fpRPQyQwMVLbQZAmWsnviYjdY27fss3gbzxO0zly-MA4&s=10",
        },
    },
    {
        questionProps: {
            headerText: "What is this ornament?",
            imageSrc: ddMonkee,
        },
        answerProps: {
            headerText: "Monkee",
            imageSrc: "https://m.media-amazon.com/images/I/8182FjJMi8L.jpg",
        },
    },
    {
        questionProps: {
            headerText: "What is this ornament?",
            imageSrc: ddCrocTree,
        },
        answerProps: {
            headerText: "Rainbow Croc Tree",
            imageSrc:
                "https://img.huffingtonpost.com/asset/674d507a1400001500904d36.png?ops=scalefit_960_noupscale&format=webp",
        },
    },
    {
        questionProps: {
            headerText: "What is this ornament?",
            imageSrc: ddBabyToe,
        },
        answerProps: {
            headerText: "Baby Toe",
            imageSrc:
                "https://img.boredpanda.com/unsafe/rs:fit:750:0/q:70/aHR0cHM6Ly9zdGF0aWMuYm9yZWRwYW5kYS5jb20vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAyNi8xMi9iZXN0LWNocmlzdG1hcy1kZXNpZ24tZmFpbHMtNmIxZmM3YTMxNGUyZl9fNzAwLmpwZw.webp",
        },
    },
    {
        questionProps: {
            headerText: "What is this ornament?",
            imageSrc: ddShriveledSanta,
        },
        answerProps: {
            headerText: "Shriveled Santa",
            imageSrc:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdcNHAh5WPSItepNjoXhHVMtoZI5Eltzc63Is6bWIw4YkyD5sUIFQFsK8&s=10",
        },
    },
    ///////////////////////////////
    // #endregion                //
    // #region Holiday Potpourri //
    ///////////////////////////////
    {
        questionProps: {
            headerText:
                "Which holiday movie was the most streamed movie of 2025?",
            imageSrc: "https://i.imgur.com/hkZPVYS.jpg",
        },
        answerProps: {
            headerText: "Home Alone! (1990)",
            imageSrc:
                "https://www.nielsen.com/wp-content/uploads/sites/2/2025/12/867-holiday-movies-article-graphics-v4-2.png?resize=1024,576",
        },
    },
    {
        questionProps: {
            headerText: "What movie are they reviewing?",
            imageSrc: "https://i.imgur.com/iuLNwFU.png",
        },
        answerProps: {
            headerText: "Home Alone! (1990)",
            imageSrc: "https://i.imgur.com/ZRUn00M.png",
        },
    },
    {
        questionProps: {
            headerText: "Solve the Riddle",
            bodyText:
                "“There is no armor I can't crack!” is this warrior's dictum. You prep a target from the sack, gifting it's next victim. The more its fed, the more you feast: Kernels, not of wisdom",
        },
        answerProps: {
            headerText: "A Nutcracker",
            imageSrc:
                "https://media0.giphy.com/media/M6IEvYZGDQs1sPEBnV/200w.gif?cid=6c09b952c4eouqxh3x93opac9hl1d9v2zn0czb8afjqo9o78&ep=v1_gifs_search&rid=200w.gif&ct=g",
        },
    },
    {
        questionProps: {
            headerText:
                "What is the only day of the week that Hanukkah cannot begin on?",
            imageSrc:
                "https://i.etsystatic.com/9684337/r/il/fff768/1355220504/il_1080xN.1355220504_898c.jpg",
        },
        answerProps: {
            headerText: "Tuesday",
            bodyText:
                "Hanukkah starts on the 25th day of Kislev in the Hebrew calendar.  Hanukkah can't fall on a Tuesday due to the way the Hebrew calendar's months adjust each year to the solar and lunar cycles the calendar is based on.",
            imageSrc:
                "https://www.101planners.com/wp-content/uploads/2021/08/Jewish-Months-color.webp",
        },
    },
    {
        questionProps: {
            headerText: "Name The Lyrics",
            imageSrc: termiteSmile,
        },
        answerProps: {
            headerText: "You have termites in your smile",
            bodyText:
                "Christmas Fun Fact: The singer of this song was also the voice of Tony the Tiger",
            videoSrc:
                "https://www.youtube.com/embed/3Hj3U18FHgQ?si=gFrobeNFI6B2xLrP",
            startTime: 62,
        },
    },
    ////////////////
    // #endregion //
    ////////////////
];

export default christmas2026Cards;
