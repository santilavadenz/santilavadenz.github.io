// The runtime may arrive after DOMContentLoaded when styles load slowly.
const onSiteDomReady = callback => {
    const navigation = performance.getEntriesByType('navigation')[0];
    if (document.readyState === 'complete' || navigation?.domContentLoadedEventStart > 0) {
        queueMicrotask(callback);
    } else {
        document.addEventListener('DOMContentLoaded', callback, { once: true });
    }
};
/* Santilavadenz site runtime. Loaded after document parsing. */

    // --- SISTEMA DE IDIOMAS ---
    const siteTranslations = {
    "Navigation": {"es": "Navegación", "pt": "Navegação", "fr": "Navigation"},
    "Close menu": {"es": "Cerrar menú", "pt": "Fechar menu", "fr": "Fermer le menu"},
    "Abrir menú": {"es": "Abrir menú", "pt": "Abrir menu", "fr": "Ouvrir le menu", "en": "Open menu"},
    "Cerrar": {"es": "Cerrar", "pt": "Fechar", "fr": "Fermer", "en": "Close"},
    "Bajar": {"es": "Bajar", "pt": "Rolar para baixo", "fr": "Faire défiler vers le bas", "en": "Scroll down"},
    "Preparando la página": {"es": "Preparando la página", "pt": "Preparando a página", "fr": "Préparation de la page", "en": "Preparing the page"},
    "Piano de cola": {"es": "Piano de cola", "pt": "Piano de cauda", "fr": "Piano à queue", "en": "Grand piano"},
    "Santilavadenz music player": {"es": "Reproductor de música de Santilavadenz", "pt": "Reprodutor de música de Santilavadenz", "fr": "Lecteur de musique de Santilavadenz"},
    "Play or pause audio": {"es": "Reproducir o pausar audio", "pt": "Reproduzir ou pausar áudio", "fr": "Lire ou mettre l’audio en pause"},
    "Previous track": {"es": "Canción anterior", "pt": "Faixa anterior", "fr": "Titre précédent"},
    "Next track": {"es": "Siguiente canción", "pt": "Próxima faixa", "fr": "Titre suivant"},
    "Store categories": {"es": "Categorías de la tienda", "pt": "Categorias da loja", "fr": "Catégories de la boutique"},
    "Sheet Music editions": {"es": "Ediciones de partituras", "pt": "Edições de partituras", "fr": "Éditions de partitions"},
    "Previous sheet music edition": {"es": "Partitura anterior", "pt": "Partitura anterior", "fr": "Partition précédente"},
    "Next sheet music edition": {"es": "Siguiente partitura", "pt": "Próxima partitura", "fr": "Partition suivante"},
    "Velune Sheet Music": {"es": "Partitura de Velune", "pt": "Partitura de Velune", "fr": "Partition de Velune"},
    "Serune Sheet Music": {"es": "Partitura de Serune", "pt": "Partitura de Serune", "fr": "Partition de Serune"},
    "Original audio recordings": {"es": "Grabaciones de audio originales", "pt": "Gravações de áudio originais", "fr": "Enregistrements audio originaux"},
    "Previous audio recording": {"es": "Grabación anterior", "pt": "Gravação anterior", "fr": "Enregistrement précédent"},
    "Next audio recording": {"es": "Siguiente grabación", "pt": "Próxima gravação", "fr": "Enregistrement suivant"},
    "Velune Audio": {"es": "Audio de Velune", "pt": "Áudio de Velune", "fr": "Audio de Velune"},
    "Noir Audio": {"es": "Audio de Noir", "pt": "Áudio de Noir", "fr": "Audio de Noir"},
    "Serune cover art": {"es": "Portada de Serune", "pt": "Capa de Serune", "fr": "Pochette de Serune"},
    "Original recording videos": {"es": "Videos de grabaciones originales", "pt": "Vídeos de gravações originais", "fr": "Vidéos des enregistrements originaux"},
    "Previous video": {"es": "Video anterior", "pt": "Vídeo anterior", "fr": "Vidéo précédente"},
    "Next video": {"es": "Siguiente video", "pt": "Próximo vídeo", "fr": "Vidéo suivante"},
    "Seek video": {"es": "Posición del video", "pt": "Posição do vídeo", "fr": "Position de la vidéo"},
    "Restart video": {"es": "Reiniciar video", "pt": "Reiniciar vídeo", "fr": "Redémarrer la vidéo"},
    "Play / Pause": {"es": "Reproducir / Pausar", "pt": "Reproduzir / Pausar", "fr": "Lecture / Pause"},
    "Back": {"es": "Volver", "pt": "Voltar", "fr": "Retour"},
    "Concept": {"es": "Concepto", "pt": "Conceito", "fr": "Concept"},
    "Listen on": {"es": "Escuchar en", "pt": "Ouvir em", "fr": "Écouter sur"},
    "Tracks": {"es": "Canciones", "pt": "Faixas", "fr": "Titres"},
    "Follow Santilavadenz": {"es": "Sigue a Santilavadenz", "pt": "Siga Santilavadenz", "fr": "Suivre Santilavadenz"},
    "your@email.com": {"es": "tu@email.com", "pt": "seu@email.com", "fr": "votre@email.com"},
    "Original videos of my compositions and arrangements, from which the audio released on Spotify, Apple Music, and other streaming platforms is taken. Each video features the original performance, edited in my signature visual style.": {"es": "Videos originales de mis composiciones y arreglos, de los que se extrae el audio publicado en Spotify, Apple Music y otras plataformas de streaming. Cada video presenta la interpretación original, editada con mi estilo visual característico.", "pt": "Vídeos originais das minhas composições e arranjos, dos quais é extraído o áudio lançado no Spotify, Apple Music e outras plataformas de streaming. Cada vídeo apresenta a performance original, editada com meu estilo visual característico.", "fr": "Vidéos originaux de mes compositions et arrangements, dont est tiré l’audio publié sur Spotify, Apple Music et d’autres plateformes de streaming. Chaque vidéo présente l’interprétation originale, montée dans mon style visuel distinctif."},
    "Original recording of Serune.": {"es": "Grabación original de Serune.", "pt": "Gravação original de Serune.", "fr": "Enregistrement original de Serune."},
    "SERUNE — VIDEO": {"es": "SERUNE — VIDEO", "pt": "SERUNE — VÍDEO", "fr": "SERUNE — VIDÉO"},
    "Serune performance preview": {"es": "Vista previa de la interpretación de Serune", "pt": "Prévia da performance de Serune", "fr": "Aperçu de la performance de Serune"},
    "Serune original performance video": {"es": "Video de la interpretación original de Serune", "pt": "Vídeo da performance original de Serune", "fr": "Vidéo de la performance originale de Serune"},
    "Play Serune video preview": {"es": "Reproducir vista previa de Serune", "pt": "Reproduzir prévia de Serune", "fr": "Lire l’aperçu vidéo de Serune"},
    "Noir performance preview": {"es": "Vista previa de la interpretación de Noir", "pt": "Prévia da performance de Noir", "fr": "Aperçu de la performance de Noir"},
    "Noir original performance video": {"es": "Video de la interpretación original de Noir", "pt": "Vídeo da performance original de Noir", "fr": "Vidéo de la performance originale de Noir"},
    "Play Noir video preview": {"es": "Reproducir vista previa de Noir", "pt": "Reproduzir prévia de Noir", "fr": "Lire l’aperçu vidéo de Noir"},
    "Follow on Instagram": {"es": "Seguir en Instagram", "pt": "Seguir no Instagram", "fr": "Suivre sur Instagram"},
    "Follow on TikTok": {"es": "Seguir en TikTok", "pt": "Seguir no TikTok", "fr": "Suivre sur TikTok"},
    "Follow on YouTube": {"es": "Seguir en YouTube", "pt": "Seguir no YouTube", "fr": "Suivre sur YouTube"},
    "Follow on Spotify": {"es": "Seguir en Spotify", "pt": "Seguir no Spotify", "fr": "Suivre sur Spotify"},
    "Follow on Apple Music": {"es": "Seguir en Apple Music", "pt": "Seguir no Apple Music", "fr": "Suivre sur Apple Music"},
    "Music": {
        "es": "Música",
        "pt": "Música",
        "fr": "Musique"
    },
    "Store": {
        "es": "Tienda",
        "pt": "Loja",
        "fr": "Boutique"
    },
    "About Me": {
        "es": "Sobre mí",
        "pt": "Sobre mim",
        "fr": "À propos"
    },
    "Contact": {
        "es": "Contacto",
        "pt": "Contato",
        "fr": "Contact"
    },
    "My music seeks to tell you a story.": {
        "es": "Mi música busca contarte una historia.",
        "pt": "Minha música busca contar uma história para você.",
        "fr": "Ma musique cherche à vous raconter une histoire."
    },
    "Listen Now": {
        "es": "Escuchar ahora",
        "pt": "Ouvir agora",
        "fr": "Écouter maintenant"
    },
    "Sheet Music": {
        "es": "Partituras",
        "pt": "Partituras",
        "fr": "Partitions"
    },
    "Latest Releases": {
        "es": "Últimos lanzamientos",
        "pt": "Lançamentos recentes",
        "fr": "Dernières sorties"
    },
    "Single": {
        "es": "Sencillo",
        "pt": "Single",
        "fr": "Single"
    },
    "08/31/2026": {
        "es": "31/08/2026",
        "pt": "31/08/2026",
        "fr": "31/08/2026"
    },
    "\"In the end, only the moments that made it all worthwhile remain.\"": {
        "es": "\"Al final, solo permanecen los momentos que hicieron que todo valiera la pena.\"",
        "pt": "\"No fim, permanecem apenas os momentos que fizeram tudo valer a pena.\"",
        "fr": "\"Au final, seuls restent les moments qui ont fait que tout en valait la peine.\""
    },
    "Tu navegador no soporta el elemento de audio.": {
        "es": "Tu navegador no admite el elemento de audio.",
        "pt": "Seu navegador não suporta o elemento de áudio.",
        "fr": "Votre navigateur ne prend pas en charge l’élément audio."
    },
    "Download the official PDF sheet music, carefully fingered and meticulously reviewed for a faithful interpretation of the piece.": {
        "es": "Descarga la partitura oficial en PDF, cuidadosamente digitada y revisada minuciosamente para una interpretación fiel de la pieza.",
        "pt": "Baixe a partitura oficial em PDF, cuidadosamente dedilhada e meticulosamente revisada para uma interpretação fiel da peça.",
        "fr": "Téléchargez la partition officielle en PDF, soigneusement doigtée et minutieusement révisée pour une interprétation fidèle de la pièce."
    },
    "(The purchase does not transfer or grant any ownership, copyright, or intellectual property rights in the composition or sheet music.)": {
        "es": "(La compra no transfiere ni concede ningún derecho de propiedad, derecho de autor o derecho de propiedad intelectual sobre la composición o la partitura.)",
        "pt": "(A compra não transfere nem concede qualquer direito de propriedade, direito autoral ou direito de propriedade intelectual sobre a composição ou a partitura.)",
        "fr": "(L’achat ne transfère ni ne confère aucun droit de propriété, droit d’auteur ou droit de propriété intellectuelle sur la composition ou la partition.)"
    },
    "Format: PDF": {
        "es": "Formato: PDF",
        "pt": "Formato: PDF",
        "fr": "Format : PDF"
    },
    "Piano Solo": {
        "es": "Piano solo",
        "pt": "Piano solo",
        "fr": "Piano solo"
    },
    "Difficulty: Intermediate": {
        "es": "Dificultad: Intermedio",
        "pt": "Dificuldade: Intermediário",
        "fr": "Difficulté : Intermédiaire"
    },
    "Difficulty: Hard": {
        "es": "Dificultad: Difícil",
        "pt": "Dificuldade: Difícil",
        "fr": "Difficulté : Difficile"
    },
    "One of my most intimate and emotional pieces. It explores nostalgia, love, gratitude, and peace, like a final memory of the moments that, in the end, made life worth living.": {
        "es": "Una de mis piezas más íntimas y emotivas. Explora la nostalgia, el amor, la gratitud y la paz, como un recuerdo final de los momentos que, al final, hicieron que la vida valiera la pena.",
        "pt": "Uma das minhas peças mais íntimas e emocionais. Ela explora a nostalgia, o amor, a gratidão e a paz, como uma memória final dos momentos que, no fim, fizeram a vida valer a pena.",
        "fr": "L’une de mes pièces les plus intimes et émouvantes. Elle explore la nostalgie, l’amour, la gratitude et la paix, comme un dernier souvenir des moments qui, au final, ont fait que la vie en valait la peine."
    },
    "Buy Now": {
        "es": "Comprar ahora",
        "pt": "Comprar agora",
        "fr": "Acheter maintenant"
    },
    "Coming Soon": {
        "es": "Próximamente",
        "pt": "Em breve",
        "fr": "Bientôt disponible"
    },
    "Coming soon": {
        "es": "Próximamente",
        "pt": "Em breve",
        "fr": "Bientôt disponible"
    },
    "The official Serune sheet music is in preparation and will be available here soon.": {
        "es": "La partitura oficial de Serune está en preparación y estará disponible aquí próximamente.",
        "pt": "A partitura oficial de Serune está sendo preparada e estará disponível aqui em breve.",
        "fr": "La partition officielle de Serune est en préparation et sera bientôt disponible ici."
    },
    "Currently Unavailable": {
        "es": "No disponible actualmente",
        "pt": "Indisponível no momento",
        "fr": "Actuellement indisponible"
    },
    "The Original Recording": {
        "es": "La grabación original",
        "pt": "A gravação original",
        "fr": "L’enregistrement original"
    },
    "Purchase the original audio recording": {
        "es": "Compra la grabación de audio original.",
        "pt": "Compre a gravação de áudio original.",
        "fr": "Achetez l’enregistrement audio original."
    },
    "(Purchasing this recording does not transfer or grant any copyright, ownership, or intellectual property rights. It is provided for personal use only.)": {
        "es": "(La compra de esta grabación no transfiere ni concede ningún derecho de autor, propiedad o derecho de propiedad intelectual. Se proporciona únicamente para uso personal.)",
        "pt": "(A compra desta gravação não transfere nem concede qualquer direito autoral, de propriedade ou de propriedade intelectual. Ela é fornecida apenas para uso pessoal.)",
        "fr": "(L’achat de cet enregistrement ne transfère ni ne confère aucun droit d’auteur, de propriété ou de propriété intellectuelle. Il est fourni uniquement pour un usage personnel.)"
    },
    "Format: WAV": {
        "es": "Formato: WAV",
        "pt": "Formato: WAV",
        "fr": "Format : WAV"
    },
    "Master Audio": {
        "es": "Audio maestro",
        "pt": "Áudio master",
        "fr": "Audio master"
    },
    "Available Now": {
        "es": "Disponible ahora",
        "pt": "Disponível agora",
        "fr": "Disponible maintenant"
    },
    "Serune — Original Audio Recording": {
        "es": "Serune — Grabación de audio original",
        "pt": "Serune — Gravação de áudio original",
        "fr": "Serune — Enregistrement audio original"
    },
    "Velune — Original Audio Recording": {
        "es": "Velune — Grabación de audio original",
        "pt": "Velune — Gravação de áudio original",
        "fr": "Velune — Enregistrement audio original"
    },
    "The recording preserves some natural noises and sounds that emerged during the moment it was recorded. They were not added or sought intentionally, but are kept because they make the experience feel more real, close, and authentic.": {
        "es": "La grabación conserva algunos ruidos y sonidos naturales que surgieron durante el momento en que fue grabada. No fueron añadidos ni buscados intencionalmente, pero se mantienen porque hacen que la experiencia se sienta más real, cercana y auténtica.",
        "pt": "A gravação preserva alguns ruídos e sons naturais que surgiram no momento em que foi gravada. Eles não foram adicionados nem buscados intencionalmente, mas são mantidos porque tornam a experiência mais real, próxima e autêntica.",
        "fr": "L’enregistrement conserve certains bruits et sons naturels apparus au moment où il a été réalisé. Ils n’ont pas été ajoutés ni recherchés intentionnellement, mais sont conservés parce qu’ils rendent l’expérience plus réelle, proche et authentique."
    },
    "The original recording of my piano arrangement and interpretation of": {
        "es": "La grabación original de mi arreglo e interpretación al piano de",
        "pt": "A gravação original do meu arranjo e interpretação ao piano de",
        "fr": "L’enregistrement original de mon arrangement et de mon interprétation au piano de"
    },
    ", an original song by anoufie. The recording preserves the natural sounds and details of the original session, maintaining the authenticity and character of the performance.": {
        "es": ", una canción original de anoufie. La grabación conserva los sonidos y detalles naturales de la sesión original, manteniendo la autenticidad y el carácter de la interpretación.",
        "pt": ", uma música original de anoufie. A gravação preserva os sons e detalhes naturais da sessão original, mantendo a autenticidade e o caráter da performance.",
        "fr": ", une chanson originale d’anoufie. L’enregistrement préserve les sons et les détails naturels de la session originale, en conservant l’authenticité et le caractère de la performance."
    },
    ", an original song by anoufie.": {
        "es": ", una canción original de anoufie.",
        "pt": ", uma música original de anoufie.",
        "fr": ", une chanson originale d’anoufie."
    },
    "Original composer: anoufie": {
        "es": "Compositor original: anoufie",
        "pt": "Compositor original: anoufie",
        "fr": "Compositeur original : anoufie"
    },
    "Original Audio Recording": {
        "es": "Grabación de audio original",
        "pt": "Gravação de áudio original",
        "fr": "Enregistrement audio original"
    },
    "Original Recording Video": {
        "es": "Video de grabación original",
        "pt": "Vídeo da gravação original",
        "fr": "Vidéo de l’enregistrement original"
    },
    "Back to card": {
        "es": "Volver a la tarjeta",
        "pt": "Voltar ao cartão",
        "fr": "Retour à la carte"
    },
    "Restart": {
        "es": "Reiniciar",
        "pt": "Reiniciar",
        "fr": "Recommencer"
    },
    "Fullscreen": {
        "es": "Pantalla completa",
        "pt": "Tela cheia",
        "fr": "Plein écran"
    },
    "Exit fullscreen": {
        "es": "Salir de pantalla completa",
        "pt": "Sair da tela cheia",
        "fr": "Quitter le plein écran"
    },
    "Preview unavailable in this browser": {
        "es": "Vista previa no disponible en este navegador",
        "pt": "Prévia indisponível neste navegador",
        "fr": "Aperçu indisponible dans ce navigateur"
    },
    "Fullscreen is unavailable in this browser": {
        "es": "La pantalla completa no está disponible en este navegador",
        "pt": "Tela cheia indisponível neste navegador",
        "fr": "Le plein écran n’est pas disponible dans ce navigateur"
    },
    "Exclusive video performances of original compositions and selected arrangements, showcasing the performance behind the music.": {
        "es": "Interpretaciones exclusivas en video de composiciones originales y arreglos seleccionados, mostrando la interpretación detrás de la música.",
        "pt": "Performances exclusivas em vídeo de composições originais e arranjos selecionados, mostrando a performance por trás da música.",
        "fr": "Des performances vidéo exclusives de compositions originales et d’arrangements sélectionnés, mettant en valeur l’interprétation derrière la musique."
    },
    "(Purchasing a video does not transfer or grant any ownership, copyright, intellectual property, or other rights in the composition, arrangement, or recording.)": {
        "es": "(La compra de un video no transfiere ni concede ningún derecho de propiedad, derecho de autor, propiedad intelectual ni ningún otro derecho sobre la composición, el arreglo o la grabación.)",
        "pt": "(A compra de um vídeo não transfere nem concede qualquer direito de propriedade, direito autoral, propriedade intelectual ou qualquer outro direito sobre a composição, o arranjo ou a gravação.)",
        "fr": "(L’achat d’une vidéo ne transfère ni ne confère aucun droit de propriété, droit d’auteur, droit de propriété intellectuelle ou autre droit sur la composition, l’arrangement ou l’enregistrement.)"
    },
    "Video MP4 • 4K": {
        "es": "Video MP4 • 4K",
        "pt": "Vídeo MP4 • 4K",
        "fr": "Vidéo MP4 • 4K"
    },
    "Velune - video": {
        "es": "Velune - video",
        "pt": "Velune - vídeo",
        "fr": "Velune - vidéo"
    },
    "The complete, uncut 4K video recording of the performance. Experience every expression, nuance, and detail from the exact session that inspired the single.": {
        "es": "La grabación completa y sin cortes en video 4K de la interpretación. Vive cada expresión, matiz y detalle de la sesión exacta que inspiró el single.",
        "pt": "A gravação completa e sem cortes em vídeo 4K da performance. Vivencie cada expressão, nuance e detalhe da sessão exata que inspirou o single.",
        "fr": "L’enregistrement vidéo 4K complet et sans coupures de la performance. Découvrez chaque expression, nuance et détail de la session exacte qui a inspiré le single."
    },
    "Video 4K • 60 FPS": {
        "es": "Video 4K • 60 FPS",
        "pt": "Vídeo 4K • 60 FPS",
        "fr": "Vidéo 4K • 60 FPS"
    },
    "Noir - video": {
        "es": "Noir - video",
        "pt": "Noir - vídeo",
        "fr": "Noir - vidéo"
    },
    "My piano arrangement and interpretation of": {
        "es": "Mi arreglo e interpretación al piano de",
        "pt": "Meu arranjo e interpretação ao piano de",
        "fr": "Mon arrangement et mon interprétation au piano de"
    },
    "by anoufie. This is the original video recording of the performance, from which the audio for my Spotify release was taken.": {
        "es": "de anoufie. Esta es la grabación de video original de la interpretación, de la cual se tomó el audio para mi lanzamiento en Spotify.",
        "pt": "de anoufie. Esta é a gravação de vídeo original da performance, da qual foi extraído o áudio do meu lançamento no Spotify.",
        "fr": "d’anoufie. Il s’agit de l’enregistrement vidéo original de la performance, dont l’audio de ma sortie sur Spotify a été extrait."
    },
    "Serune - video": {
        "es": "Serune - video",
        "pt": "Serune - vídeo",
        "fr": "Serune - vidéo"
    },
    "Coming soon.": {
        "es": "Próximamente.",
        "pt": "Em breve.",
        "fr": "Bientôt disponible."
    },
    "My Story": {
        "es": "Mi historia",
        "pt": "Minha história",
        "fr": "Mon histoire"
    },
    "My family has always been surrounded by music. From a young age, I grew up deeply influenced by it, and I am incredibly grateful for that, because it is one of the best things that could have happened to me. I was introduced to the piano at a very young age thanks to my father, who is also a pianist. However, it wasn't until 2020 that I started playing, simply for fun and to experiment, without really being focused on it. In 2024, I discovered a music academy where I studied cello for a while. There, I found a piano that would completely change my relationship with music. That year, I became genuinely interested in the piano and, little by little, fell completely in love with it. I was lucky enough to build a very close friendship with the owner of the academy, who gave me a key to the place so I could practice there on weekends. I started spending countless hours with that piano. I grew incredibly attached to it and developed a connection with it that I had never felt with any other instrument. That same piano is the one that appears in all of my videos and through which many people discovered my music.": {
        "es": "Mi familia siempre ha estado rodeada de música. Desde pequeño crecí profundamente influenciado por ella, y estoy increíblemente agradecido por eso, porque es una de las mejores cosas que podrían haberme pasado. Conocí el piano desde muy pequeño gracias a mi padre, que también es pianista. Sin embargo, no fue hasta 2020 cuando empecé a tocar, simplemente por diversión y para experimentar, sin estar realmente enfocado en ello. En 2024 descubrí una academia de música donde estudié cello durante un tiempo. Allí encontré un piano que cambiaría por completo mi relación con la música. Ese año me interesé de verdad por el piano y, poco a poco, me enamoré completamente de él. Tuve la suerte de construir una amistad muy cercana con el dueño de la academia, quien me dio una llave del lugar para poder practicar allí los fines de semana. Empecé a pasar incontables horas con ese piano. Me encariñé muchísimo con él y desarrollé una conexión que nunca había sentido con ningún otro instrumento. Ese mismo piano es el que aparece en todos mis videos y a través del cual muchas personas descubrieron mi música.",
        "pt": "Minha família sempre esteve cercada de música. Desde pequeno, cresci profundamente influenciado por ela, e sou imensamente grato por isso, porque é uma das melhores coisas que poderiam ter acontecido comigo. Conheci o piano ainda muito jovem graças ao meu pai, que também é pianista. No entanto, foi somente em 2020 que comecei a tocar, simplesmente por diversão e para experimentar, sem estar realmente focado nisso. Em 2024, descobri uma academia de música onde estudei violoncelo por um tempo. Lá, encontrei um piano que mudaria completamente minha relação com a música. Naquele ano, passei a me interessar de verdade pelo piano e, pouco a pouco, me apaixonei completamente por ele. Tive a sorte de construir uma amizade muito próxima com o dono da academia, que me deu uma chave do local para que eu pudesse praticar ali nos fins de semana. Comecei a passar incontáveis horas com aquele piano. Fiquei extremamente ligado a ele e desenvolvi uma conexão que nunca havia sentido com nenhum outro instrumento. Esse mesmo piano é o que aparece em todos os meus vídeos e através do qual muitas pessoas descobriram minha música.",
        "fr": "Ma famille a toujours été entourée de musique. Dès mon plus jeune âge, j’ai grandi profondément influencé par elle, et j’en suis incroyablement reconnaissant, car c’est l’une des meilleures choses qui aient pu m’arriver. J’ai découvert le piano très jeune grâce à mon père, qui est également pianiste. Cependant, ce n’est qu’en 2020 que j’ai commencé à jouer, simplement pour m’amuser et expérimenter, sans vraiment m’y consacrer. En 2024, j’ai découvert une académie de musique où j’ai étudié le violoncelle pendant un certain temps. Là-bas, j’ai trouvé un piano qui allait complètement changer ma relation avec la musique. Cette année-là, je me suis véritablement intéressé au piano et, petit à petit, je suis complètement tombé amoureux de cet instrument. J’ai eu la chance de nouer une amitié très proche avec le propriétaire de l’académie, qui m’a donné une clé du lieu afin que je puisse y pratiquer le week-end. J’ai commencé à passer d’innombrables heures avec ce piano. Je m’y suis énormément attaché et j’ai développé avec lui une connexion que je n’avais jamais ressentie avec aucun autre instrument. C’est ce même piano qui apparaît dans toutes mes vidéos et grâce auquel beaucoup de personnes ont découvert ma musique."
    },
    "Throughout that year and into 2025, my interest in the piano grew enormously. I became increasingly immersed in classical music, especially because I felt it was one of the best ways to push the piano to its limits and discover everything it could express. Although I took some lessons over the years, they were very few, largely due to agreements with my parents. I never felt particularly interested in academic music education or in learning music from a purely theoretical perspective. My relationship with the piano has always been much more personal: learning on my own, exploring, listening, and spending hours playing. That is why I consider myself primarily self-taught. In 2024, I also began composing more and more. I had already created some things before, but that piano brought a huge change to my inspiration. I felt that ideas simply appeared, and that I could express things through the instrument that I hadn't known how to express before.": {
        "es": "A lo largo de ese año y durante 2025, mi interés por el piano creció enormemente. Me fui sumergiendo cada vez más en la música clásica, especialmente porque sentía que era una de las mejores maneras de llevar el piano al límite y descubrir todo lo que podía expresar. Aunque recibí algunas clases a lo largo de los años, fueron muy pocas, en gran parte debido a acuerdos con mis padres. Nunca me interesó especialmente la educación musical académica ni aprender música desde una perspectiva puramente teórica. Mi relación con el piano siempre ha sido mucho más personal: aprender por mi cuenta, explorar, escuchar y pasar horas tocando. Por eso me considero principalmente autodidacta. En 2024 también comencé a componer cada vez más. Ya había creado algunas cosas antes, pero aquel piano supuso un enorme cambio para mi inspiración. Sentía que las ideas simplemente aparecían y que podía expresar a través del instrumento cosas que antes no sabía cómo expresar.",
        "pt": "Ao longo daquele ano e entrando em 2025, meu interesse pelo piano cresceu enormemente. Fui me envolvendo cada vez mais com a música clássica, especialmente porque sentia que era uma das melhores maneiras de levar o piano aos seus limites e descobrir tudo o que ele podia expressar. Embora tenha tido algumas aulas ao longo dos anos, foram muito poucas, em grande parte devido a acordos com meus pais. Nunca me interessei particularmente pela educação musical acadêmica ou por aprender música de uma perspectiva puramente teórica. Minha relação com o piano sempre foi muito mais pessoal: aprender sozinho, explorar, ouvir e passar horas tocando. Por isso, considero-me principalmente autodidata. Em 2024, também comecei a compor cada vez mais. Eu já havia criado algumas coisas antes, mas aquele piano trouxe uma enorme mudança para minha inspiração. Eu sentia que as ideias simplesmente surgiam e que podia expressar através do instrumento coisas que antes não sabia como expressar.",
        "fr": "Au cours de cette année et jusqu’en 2025, mon intérêt pour le piano a énormément grandi. Je me suis de plus en plus plongé dans la musique classique, notamment parce que je pensais que c’était l’une des meilleures façons de pousser le piano à ses limites et de découvrir tout ce qu’il pouvait exprimer. Bien que j’aie pris quelques leçons au fil des années, elles furent très peu nombreuses, en grande partie en raison d’accords avec mes parents. Je ne me suis jamais particulièrement intéressé à l’enseignement musical académique ni à l’apprentissage de la musique d’un point de vue purement théorique. Ma relation avec le piano a toujours été beaucoup plus personnelle : apprendre seul, explorer, écouter et passer des heures à jouer. C’est pourquoi je me considère avant tout comme autodidacte. En 2024, j’ai également commencé à composer de plus en plus. J’avais déjà créé certaines choses auparavant, mais ce piano a provoqué un immense changement dans mon inspiration. J’avais l’impression que les idées apparaissaient simplement et que je pouvais exprimer à travers l’instrument des choses que je ne savais pas exprimer auparavant."
    },
    "\"What started as a passion for playing and creating music slowly became something much bigger... turning emotions into music and sharing them with the world.\"": {
        "es": "\"Lo que comenzó como una pasión por tocar y crear música poco a poco se convirtió en algo mucho más grande... transformar emociones en música y compartirlas con el mundo.\"",
        "pt": "\"O que começou como uma paixão por tocar e criar música aos poucos se tornou algo muito maior... transformando emoções em música e compartilhando-as com o mundo.\"",
        "fr": "\"Ce qui a commencé comme une passion pour jouer et créer de la musique est lentement devenu quelque chose de beaucoup plus grand... transformer les émotions en musique et les partager avec le monde.\""
    },
    "On October 22, 2025, I decided to record myself playing and upload one of my videos to social media. I had no idea what would happen next, but it ended up being one of the best decisions I could have made. Through social media, I began sharing piano performances and original ideas, connecting with people from all over the world who found something of themselves in my music. Over time, those videos reached millions of people and introduced my music to an audience I never imagined having. But beyond the numbers, what means the most to me is seeing people learn my songs, make covers, create edits, and tell me that my music inspired them to play the piano or simply made them feel something. That is what Santilavadenz is about. Today, I am focused on developing my own sound and releasing original music, while continuing to build a community around the piano and everything that music can express without words. This is only the beginning.": {
        "es": "El 22 de octubre de 2025, decidí grabarme tocando y subir uno de mis videos a las redes sociales. No tenía idea de qué sucedería después, pero terminó siendo una de las mejores decisiones que podría haber tomado. A través de las redes sociales, comencé a compartir interpretaciones al piano e ideas originales, conectando con personas de todo el mundo que encontraron algo de sí mismas en mi música. Con el tiempo, esos videos llegaron a millones de personas y presentaron mi música a un público que nunca imaginé tener. Pero más allá de las cifras, lo que más significa para mí es ver a personas aprender mis canciones, hacer covers, crear ediciones y decirme que mi música las inspiró a tocar el piano o simplemente les hizo sentir algo. De eso se trata Santilavadenz. Hoy estoy enfocado en desarrollar mi propio sonido y lanzar música original, mientras sigo construyendo una comunidad alrededor del piano y de todo lo que la música puede expresar sin palabras. Esto es solo el comienzo.",
        "pt": "Em 22 de outubro de 2025, decidi me gravar tocando e publicar um dos meus vídeos nas redes sociais. Eu não fazia ideia do que aconteceria depois, mas acabou sendo uma das melhores decisões que eu poderia ter tomado. Por meio das redes sociais, comecei a compartilhar performances de piano e ideias originais, conectando-me com pessoas de todo o mundo que encontraram algo de si mesmas na minha música. Com o tempo, esses vídeos alcançaram milhões de pessoas e apresentaram minha música a um público que eu nunca imaginei ter. Mas, além dos números, o que mais significa para mim é ver pessoas aprendendo minhas músicas, fazendo covers, criando edições e me dizendo que minha música as inspirou a tocar piano ou simplesmente as fez sentir algo. É disso que se trata Santilavadenz. Hoje, estou focado em desenvolver meu próprio som e lançar música original, enquanto continuo construindo uma comunidade em torno do piano e de tudo o que a música pode expressar sem palavras. Este é apenas o começo.",
        "fr": "Le 22 octobre 2025, j’ai décidé de me filmer en train de jouer et de publier l’une de mes vidéos sur les réseaux sociaux. Je n’avais aucune idée de ce qui allait se passer ensuite, mais cela s’est avéré être l’une des meilleures décisions que j’aurais pu prendre. Grâce aux réseaux sociaux, j’ai commencé à partager des performances au piano et des idées originales, en échangeant avec des personnes du monde entier qui ont retrouvé une part d’elles-mêmes dans ma musique. Au fil du temps, ces vidéos ont atteint des millions de personnes et ont fait découvrir ma musique à un public que je n’aurais jamais imaginé avoir. Mais au-delà des chiffres, ce qui compte le plus pour moi, c’est de voir des personnes apprendre mes morceaux, faire des reprises, créer des montages et me dire que ma musique les a inspirées à jouer du piano ou leur a simplement fait ressentir quelque chose. C’est cela, Santilavadenz. Aujourd’hui, je me concentre sur le développement de mon propre son et la sortie de musique originale, tout en continuant à construire une communauté autour du piano et de tout ce que la musique peut exprimer sans mots. Ce n’est que le début."
    },
    "One last note": {
        "es": "Una última nota",
        "pt": "Uma última nota",
        "fr": "Une dernière note"
    },
    "The story continues": {
        "es": "La historia continúa",
        "pt": "A história continua",
        "fr": "L’histoire continue"
    },
    "with you.": {
        "es": "contigo.",
        "pt": "com você.",
        "fr": "avec vous."
    },
    "Direct email": {
        "es": "Correo directo",
        "pt": "E-mail direto",
        "fr": "E-mail direct"
    },
    "Or, leave a note": {
        "es": "O déjame una nota",
        "pt": "Ou deixe uma mensagem",
        "fr": "Ou laissez un mot"
    },
    "End of this chapter · beginning of the next": {
        "es": "Fin de este capítulo · comienzo del siguiente",
        "pt": "Fim deste capítulo · início do próximo",
        "fr": "Fin de ce chapitre · début du suivant"
    },
    "For business inquiries, collaborations, or just to say hello, feel free to reach out.": {
        "es": "Para consultas profesionales, colaboraciones o simplemente para saludar, no dudes en ponerte en contacto.",
        "pt": "Para consultas profissionais, colaborações ou simplesmente para dizer olá, fique à vontade para entrar em contato.",
        "fr": "Pour les demandes professionnelles, les collaborations ou simplement pour dire bonjour, n’hésitez pas à me contacter."
    },
    "Name": {
        "es": "Nombre",
        "pt": "Nome",
        "fr": "Nom"
    },
    "Email": {
        "es": "Correo electrónico",
        "pt": "E-mail",
        "fr": "E-mail"
    },
    "Message": {
        "es": "Mensaje",
        "pt": "Mensagem",
        "fr": "Message"
    },
    "Send Message": {
        "es": "Enviar mensaje",
        "pt": "Enviar mensagem",
        "fr": "Envoyer le message"
    },
    "Get In Touch": {
        "es": "Ponte en contacto",
        "pt": "Entre em contato",
        "fr": "Contactez-moi"
    },
    "Fill out the form to send a direct message, or email me directly at": {
        "es": "Completa el formulario para enviar un mensaje directo o escríbeme directamente a",
        "pt": "Preencha o formulário para enviar uma mensagem direta ou envie um e-mail diretamente para",
        "fr": "Remplissez le formulaire pour envoyer un message direct ou écrivez-moi directement à"
    },
    "Follow Me": {
        "es": "Sígueme",
        "pt": "Siga-me",
        "fr": "Suivez-moi"
    },
    "Santilavadenz. All rights reserved.": {
        "es": "Santilavadenz. Todos los derechos reservados.",
        "pt": "Santilavadenz. Todos os direitos reservados.",
        "fr": "Santilavadenz. Tous droits réservés."
    },
    "Last updated: October 2026": {
        "es": "Última actualización: octubre de 2026",
        "pt": "Última atualização: outubro de 2026",
        "fr": "Dernière mise à jour : octobre 2026"
    },
    "Welcome to the official Santilavadenz online store. By purchasing or downloading any digital product from this website, you agree to the following Terms & Conditions.": {
        "es": "Bienvenido a la tienda online oficial de Santilavadenz. Al comprar o descargar cualquier producto digital de este sitio web, aceptas los siguientes Términos y condiciones.",
        "pt": "Bem-vindo à loja online oficial da Santilavadenz. Ao comprar ou baixar qualquer produto digital deste site, você concorda com os seguintes Termos e condições.",
        "fr": "Bienvenue dans la boutique en ligne officielle de Santilavadenz. En achetant ou en téléchargeant tout produit numérique de ce site, vous acceptez les présentes Conditions générales."
    },
    "1. Digital Products": {
        "es": "1. Productos digitales",
        "pt": "1. Produtos digitais",
        "fr": "1. Produits numériques"
    },
    "The Santilavadenz store offers digital products that fall into two primary categories:": {
        "es": "La tienda de Santilavadenz ofrece productos digitales que se dividen en dos categorías principales:",
        "pt": "A loja da Santilavadenz oferece produtos digitais que se enquadram em duas categorias principais:",
        "fr": "La boutique Santilavadenz propose des produits numériques qui relèvent de deux grandes catégories :"
    },
    "Original Works:": {
        "es": "Obras originales:",
        "pt": "Obras originais:",
        "fr": "Œuvres originales :"
    },
    "Products based entirely on original compositions and master recordings created by Santilavadenz.": {
        "es": "Productos basados íntegramente en composiciones originales y grabaciones master creadas por Santilavadenz.",
        "pt": "Produtos baseados inteiramente em composições originais e gravações master criadas por Santilavadenz.",
        "fr": "Produits reposant entièrement sur des compositions originales et des enregistrements master créés par Santilavadenz."
    },
    "Covers, Arrangements, and Interpretations:": {
        "es": "Covers, arreglos e interpretaciones:",
        "pt": "Covers, arranjos e interpretações:",
        "fr": "Reprises, arrangements et interprétations :"
    },
    "Products featuring Santilavadenz’s performances, arrangements, or master recordings of compositions owned by third parties, distributed with the corresponding authorization or permission, where applicable.": {
        "es": "Productos que incluyen interpretaciones, arreglos o grabaciones master de Santilavadenz de composiciones propiedad de terceros, distribuidos con la autorización o permiso correspondiente, cuando corresponda.",
        "pt": "Produtos que apresentam performances, arranjos ou gravações master de Santilavadenz de composições pertencentes a terceiros, distribuídos com a autorização ou permissão correspondente, quando aplicável.",
        "fr": "Produits comprenant des performances, arrangements ou enregistrements master de Santilavadenz de compositions appartenant à des tiers, distribués avec l’autorisation ou la permission correspondante, le cas échéant."
    },
    "These products may include:": {
        "es": "Estos productos pueden incluir:",
        "pt": "Esses produtos podem incluir:",
        "fr": "Ces produits peuvent inclure :"
    },
    "WAV recordings (original songs and covers)": {
        "es": "Grabaciones WAV (canciones originales y covers)",
        "pt": "Gravações WAV (músicas originais e covers)",
        "fr": "Enregistrements WAV (chansons originales et reprises)"
    },
    "Official piano sheet music in PDF format (original compositions and original arrangements)": {
        "es": "Partituras oficiales para piano en formato PDF (composiciones originales y arreglos originales)",
        "pt": "Partituras oficiais para piano em formato PDF (composições originais e arranjos originais)",
        "fr": "Partitions officielles pour piano au format PDF (compositions originales et arrangements originaux)"
    },
    "Exclusive video performances": {
        "es": "Interpretaciones exclusivas en video",
        "pt": "Performances exclusivas em vídeo",
        "fr": "Performances vidéo exclusives"
    },
    "Other digital music-related products": {
        "es": "Otros productos digitales relacionados con la música",
        "pt": "Outros produtos digitais relacionados à música",
        "fr": "Autres produits numériques liés à la musique"
    },
    "All products are delivered digitally. No physical products are shipped.": {
        "es": "Todos los productos se entregan digitalmente. No se envían productos físicos.",
        "pt": "Todos os produtos são entregues digitalmente. Nenhum produto físico é enviado.",
        "fr": "Tous les produits sont livrés sous forme numérique. Aucun produit physique n’est expédié."
    },
    "2. Personal Use License": {
        "es": "2. Licencia de uso personal",
        "pt": "2. Licença de uso pessoal",
        "fr": "2. Licence d’utilisation personnelle"
    },
    "Purchasing a digital product grants the buyer a limited, non-exclusive license for personal use only. The purchased file (whether an original work or a cover/arrangement) may not be:": {
        "es": "La compra de un producto digital concede al comprador una licencia limitada y no exclusiva para uso personal únicamente. El archivo adquirido (ya sea una obra original o un cover/arreglo) no puede ser:",
        "pt": "A compra de um produto digital concede ao comprador uma licença limitada e não exclusiva somente para uso pessoal. O arquivo adquirido (seja uma obra original ou um cover/arranjo) não pode ser:",
        "fr": "L’achat d’un produit numérique accorde à l’acheteur une licence limitée et non exclusive pour un usage personnel uniquement. Le fichier acheté (qu’il s’agisse d’une œuvre originale ou d’une reprise/d’un arrangement) ne peut pas être :"
    },
    "Resold": {
        "es": "Revendido",
        "pt": "Revendido",
        "fr": "Revendu"
    },
    "Redistributed": {
        "es": "Redistribuido",
        "pt": "Redistribuído",
        "fr": "Redistribué"
    },
    "Shared with other people": {
        "es": "Compartido con otras personas",
        "pt": "Compartilhado com outras pessoas",
        "fr": "Partagé avec d’autres personnes"
    },
    "Reproduced or uploaded in full": {
        "es": "Reproducido o subido íntegramente",
        "pt": "Reproduzido ou enviado na íntegra",
        "fr": "Reproduit ou mis en ligne dans son intégralité"
    },
    "Modified or altered for redistribution": {
        "es": "Modificado o alterado para su redistribución",
        "pt": "Modificado ou alterado para redistribuição",
        "fr": "Modifié ou altéré en vue d’une redistribution"
    },
    "Used for commercial purposes": {
        "es": "Utilizado con fines comerciales",
        "pt": "Usado para fins comerciais",
        "fr": "Utilisé à des fins commerciales"
    },
    "Presented or distributed as the buyer's own work": {
        "es": "Presentado o distribuido como obra propia del comprador",
        "pt": "Apresentado ou distribuído como obra própria do comprador",
        "fr": "Présenté ou distribué comme étant l’œuvre de l’acheteur"
    },
    "without prior written permission from Santilavadenz. Purchasing a digital product does not transfer any copyright, ownership, or intellectual property rights to the buyer.": {
        "es": "sin el permiso previo y por escrito de Santilavadenz. La compra de un producto digital no transfiere ningún derecho de autor, propiedad ni derecho de propiedad intelectual al comprador.",
        "pt": "sem a autorização prévia e por escrito da Santilavadenz. A compra de um produto digital não transfere ao comprador qualquer direito autoral, de propriedade ou de propriedade intelectual.",
        "fr": "sans l’autorisation écrite préalable de Santilavadenz. L’achat d’un produit numérique ne transfère à l’acheteur aucun droit d’auteur, droit de propriété ou droit de propriété intellectuelle."
    },
    "3. Social Media and Content Use": {
        "es": "3. Uso de redes sociales y contenido",
        "pt": "3. Uso de redes sociais e conteúdo",
        "fr": "3. Utilisation des réseaux sociaux et du contenu"
    },
    "Buyers may share short excerpts or portions of purchased material on platforms such as TikTok, Instagram, YouTube, or similar platforms for personal, non-commercial purposes, provided that appropriate credit is given.": {
        "es": "Los compradores pueden compartir breves fragmentos o partes del material adquirido en plataformas como TikTok, Instagram, YouTube o plataformas similares para fines personales y no comerciales, siempre que se otorgue el crédito correspondiente.",
        "pt": "Os compradores podem compartilhar pequenos trechos ou partes do material adquirido em plataformas como TikTok, Instagram, YouTube ou plataformas semelhantes para fins pessoais e não comerciais, desde que seja dado o devido crédito.",
        "fr": "Les acheteurs peuvent partager de courts extraits ou portions du matériel acheté sur des plateformes telles que TikTok, Instagram, YouTube ou des plateformes similaires à des fins personnelles et non commerciales, à condition d’accorder le crédit approprié."
    },
    "For Original Santilavadenz Works:": {
        "es": "Para obras originales de Santilavadenz:",
        "pt": "Para obras originais de Santilavadenz:",
        "fr": "Pour les œuvres originales de Santilavadenz :"
    },
    "The credit should clearly identify the work and artist (e.g.,)": {
        "es": "El crédito debe identificar claramente la obra y al artista (por ejemplo:)",
        "pt": "O crédito deve identificar claramente a obra e o artista (por exemplo:)",
        "fr": "Le crédit doit clairement identifier l’œuvre et l’artiste (par exemple :)"
    },
    "or": {
        "es": "o",
        "pt": "ou",
        "fr": "ou"
    },
    "For Covers and Arrangements:": {
        "es": "Para covers y arreglos:",
        "pt": "Para covers e arranjos:",
        "fr": "Pour les reprises et arrangements :"
    },
    "The credit must acknowledge both the original composer/artist and Santilavadenz’s performance or arrangement (e.g.,)": {
        "es": "El crédito debe reconocer tanto al compositor/artista original como la interpretación o el arreglo de Santilavadenz (por ejemplo:)",
        "pt": "O crédito deve mencionar tanto o compositor/artista original quanto a performance ou o arranjo de Santilavadenz (por exemplo:)",
        "fr": "Le crédit doit mentionner à la fois le compositeur/artiste original et la performance ou l’arrangement de Santilavadenz (par exemple :)"
    },
    "Important Restriction:": {
        "es": "Restricción importante:",
        "pt": "Restrição importante:",
        "fr": "Restriction importante :"
    },
    "This permission strictly allows only the sharing of short excerpts. It does NOT permit commercial use, redistribution of the full purchased file, or claiming the content as the buyer's own work. The full purchased files may not be uploaded or redistributed as standalone content under any circumstances.": {
        "es": "Este permiso autoriza estrictamente únicamente el uso compartido de fragmentos breves. NO permite el uso comercial, la redistribución del archivo adquirido completo ni presentar el contenido como obra propia del comprador. Los archivos adquiridos completos no pueden subirse ni redistribuirse como contenido independiente bajo ninguna circunstancia.",
        "pt": "Esta permissão autoriza estritamente apenas o compartilhamento de pequenos trechos. NÃO permite uso comercial, redistribuição do arquivo adquirido completo ou reivindicar o conteúdo como obra própria do comprador. Os arquivos adquiridos completos não podem ser enviados ou redistribuídos como conteúdo independente em nenhuma circunstância.",
        "fr": "Cette autorisation permet strictement uniquement le partage de courts extraits. Elle n’autorise PAS l’usage commercial, la redistribution du fichier acheté dans son intégralité ni la présentation du contenu comme étant l’œuvre de l’acheteur. Les fichiers achetés dans leur intégralité ne peuvent en aucun cas être mis en ligne ou redistribués en tant que contenu autonome."
    },
    "4. Downloads": {
        "es": "4. Descargas",
        "pt": "4. Downloads",
        "fr": "4. Téléchargements"
    },
    "Each digital purchase allows the buyer up to 5 downloads of the purchased file. The buyer is responsible for keeping their downloaded files secure and for not sharing their download access with others. If a technical problem prevents the buyer from successfully downloading a purchased product, they may contact us at:": {
        "es": "Cada compra digital permite al comprador hasta 5 descargas del archivo adquirido. El comprador es responsable de mantener seguros sus archivos descargados y de no compartir su acceso de descarga con otras personas. Si un problema técnico impide al comprador descargar correctamente un producto adquirido, puede contactarnos en:",
        "pt": "Cada compra digital permite ao comprador até 5 downloads do arquivo adquirido. O comprador é responsável por manter seus arquivos baixados seguros e por não compartilhar seu acesso de download com outras pessoas. Se um problema técnico impedir o comprador de baixar com sucesso um produto adquirido, ele poderá entrar em contato conosco em:",
        "fr": "Chaque achat numérique permet à l’acheteur d’effectuer jusqu’à 5 téléchargements du fichier acheté. L’acheteur est responsable de la sécurité de ses fichiers téléchargés et de ne pas partager son accès au téléchargement avec d’autres personnes. Si un problème technique empêche l’acheteur de télécharger correctement un produit acheté, il peut nous contacter à l’adresse suivante :"
    },
    "5. Refund Policy": {
        "es": "5. Política de reembolsos",
        "pt": "5. Política de reembolso",
        "fr": "5. Politique de remboursement"
    },
    "Due to the digital nature of these products, no refunds are available once a purchased product has been downloaded at least once. If a technical issue prevents access to a purchased product, please contact us at": {
        "es": "Debido a la naturaleza digital de estos productos, no se ofrecen reembolsos una vez que un producto adquirido ha sido descargado al menos una vez. Si un problema técnico impide acceder a un producto adquirido, contáctanos en",
        "pt": "Devido à natureza digital desses produtos, não há reembolsos disponíveis depois que um produto adquirido tiver sido baixado pelo menos uma vez. Se um problema técnico impedir o acesso a um produto adquirido, entre em contato conosco em",
        "fr": "En raison de la nature numérique de ces produits, aucun remboursement n’est disponible une fois qu’un produit acheté a été téléchargé au moins une fois. Si un problème technique empêche l’accès à un produit acheté, veuillez nous contacter à"
    },
    "so that we can review the issue.": {
        "es": "para que podamos revisar el problema.",
        "pt": "para que possamos analisar o problema.",
        "fr": "afin que nous puissions examiner le problème."
    },
    "6. Copyright and Intellectual Property": {
        "es": "6. Derechos de autor y propiedad intelectual",
        "pt": "6. Direitos autorais e propriedade intelectual",
        "fr": "6. Droit d’auteur et propriété intellectuelle"
    },
    "To protect the rights of all creators, the following intellectual property terms apply to all purchases:": {
        "es": "Para proteger los derechos de todos los creadores, los siguientes términos de propiedad intelectual se aplican a todas las compras:",
        "pt": "Para proteger os direitos de todos os criadores, os seguintes termos de propriedade intelectual se aplicam a todas as compras:",
        "fr": "Afin de protéger les droits de tous les créateurs, les conditions de propriété intellectuelle suivantes s’appliquent à tous les achats :"
    },
    "6.1. Original Works by Santilavadenz": {
        "es": "6.1. Obras originales de Santilavadenz",
        "pt": "6.1. Obras originais de Santilavadenz",
        "fr": "6.1. Œuvres originales de Santilavadenz"
    },
    "All original compositions, master recordings, performances, videos, sheet music, artwork, photographs, and written materials created by Santilavadenz remain owned by Santilavadenz, subject to any applicable third-party rights. Purchasing or downloading an original product does not grant the buyer ownership of the underlying composition, master recording, or any other intellectual property.": {
        "es": "Todas las composiciones originales, grabaciones master, interpretaciones, videos, partituras, obras de arte, fotografías y materiales escritos creados por Santilavadenz siguen siendo propiedad de Santilavadenz, sin perjuicio de los derechos aplicables de terceros. Comprar o descargar un producto original no concede al comprador la propiedad de la composición subyacente, la grabación master ni ningún otro derecho de propiedad intelectual.",
        "pt": "Todas as composições originais, gravações master, performances, vídeos, partituras, obras de arte, fotografias e materiais escritos criados por Santilavadenz permanecem de propriedade de Santilavadenz, sujeitos a quaisquer direitos aplicáveis de terceiros. A compra ou o download de um produto original não concede ao comprador a propriedade da composição subjacente, da gravação master ou de qualquer outra propriedade intelectual.",
        "fr": "Toutes les compositions originales, enregistrements master, performances, vidéos, partitions, œuvres d’art, photographies et documents écrits créés par Santilavadenz restent la propriété de Santilavadenz, sous réserve des droits applicables de tiers. L’achat ou le téléchargement d’un produit original ne confère pas à l’acheteur la propriété de la composition sous-jacente, de l’enregistrement master ou de toute autre propriété intellectuelle."
    },
    "6.2. Covers, Arrangements, and Third-Party Works": {
        "es": "6.2. Covers, arreglos y obras de terceros",
        "pt": "6.2. Covers, arranjos e obras de terceiros",
        "fr": "6.2. Reprises, arrangements et œuvres de tiers"
    },
    "For products that include covers, interpretations, or arrangements of third-party compositions, the following distinctions apply:": {
        "es": "Para los productos que incluyen covers, interpretaciones o arreglos de composiciones de terceros, se aplican las siguientes distinciones:",
        "pt": "Para produtos que incluam covers, interpretações ou arranjos de composições de terceiros, aplicam-se as seguintes distinções:",
        "fr": "Pour les produits comprenant des reprises, interprétations ou arrangements de compositions de tiers, les distinctions suivantes s’appliquent :"
    },
    "Third-Party Compositions:": {
        "es": "Composiciones de terceros:",
        "pt": "Composições de terceiros:",
        "fr": "Compositions de tiers :"
    },
    "The original underlying composition remains the exclusive property of its respective composer, author, publisher, or rightsholder.": {
        "es": "La composición original subyacente sigue siendo propiedad exclusiva de su respectivo compositor, autor, editor o titular de derechos.",
        "pt": "A composição original subjacente permanece como propriedade exclusiva de seu respectivo compositor, autor, editor ou titular de direitos.",
        "fr": "La composition originale sous-jacente reste la propriété exclusive de son compositeur, auteur, éditeur ou titulaire de droits respectif."
    },
    "Santilavadenz’s Masters and Arrangements:": {
        "es": "Masters y arreglos de Santilavadenz:",
        "pt": "Masters e arranjos de Santilavadenz:",
        "fr": "Masters et arrangements de Santilavadenz :"
    },
    "The specific sound recording (master recording), performance, or original arrangement created by Santilavadenz remains protected and owned by Santilavadenz, where applicable.": {
        "es": "La grabación sonora específica (grabación master), interpretación o arreglo original creado por Santilavadenz permanece protegido y es propiedad de Santilavadenz, cuando corresponda.",
        "pt": "A gravação sonora específica (gravação master), performance ou arranjo original criado por Santilavadenz permanece protegido e é de propriedade de Santilavadenz, quando aplicável.",
        "fr": "L’enregistrement sonore spécifique (enregistrement master), la performance ou l’arrangement original créé par Santilavadenz reste protégé et appartient à Santilavadenz, le cas échéant."
    },
    "Authorizations:": {
        "es": "Autorizaciones:",
        "pt": "Autorizações:",
        "fr": "Autorisations :"
    },
    "The sale, distribution, or publication of Santilavadenz's specific recording, performance, or sheet music arrangement is done with the corresponding authorization, license, or permission, where required or applicable.": {
        "es": "La venta, distribución o publicación de la grabación, interpretación o arreglo de partitura específico de Santilavadenz se realiza con la autorización, licencia o permiso correspondiente, cuando sea necesario o aplicable.",
        "pt": "A venda, distribuição ou publicação da gravação, performance ou arranjo de partitura específico de Santilavadenz é realizada com a autorização, licença ou permissão correspondente, quando exigida ou aplicável.",
        "fr": "La vente, distribution ou publication de l’enregistrement, de la performance ou de l’arrangement de partition spécifique de Santilavadenz est effectuée avec l’autorisation, la licence ou la permission correspondante, lorsque cela est requis ou applicable."
    },
    "Non-Transfer of Permissions:": {
        "es": "No transferencia de permisos:",
        "pt": "Não transferência de permissões:",
        "fr": "Non-transfert des autorisations :"
    },
    "Any authorization, license, or permission that Santilavadenz has received from the original composer or rightsholder to sell, distribute, or publish a cover, arrangement, recording, or performance is NOT transferred to the buyer. The buyer solely receives the limited personal-use license established in these Terms & Conditions.": {
        "es": "Cualquier autorización, licencia o permiso que Santilavadenz haya recibido del compositor original o titular de derechos para vender, distribuir o publicar un cover, arreglo, grabación o interpretación NO se transfiere al comprador. El comprador recibe únicamente la licencia limitada de uso personal establecida en estos Términos y condiciones.",
        "pt": "Qualquer autorização, licença ou permissão que Santilavadenz tenha recebido do compositor original ou titular de direitos para vender, distribuir ou publicar um cover, arranjo, gravação ou performance NÃO é transferida ao comprador. O comprador recebe exclusivamente a licença limitada de uso pessoal estabelecida nestes Termos e condições.",
        "fr": "Toute autorisation, licence ou permission que Santilavadenz a reçue du compositeur original ou du titulaire de droits pour vendre, distribuer ou publier une reprise, un arrangement, un enregistrement ou une performance n’est PAS transférée à l’acheteur. L’acheteur reçoit uniquement la licence limitée d’utilisation personnelle établie dans les présentes Conditions générales."
    },
    "The buyer does not acquire any rights, ownership, or copyright over the original third-party composition nor over Santilavadenz's master recording or arrangement.": {
        "es": "El comprador no adquiere ningún derecho, propiedad ni derecho de autor sobre la composición original de terceros ni sobre la grabación master o el arreglo de Santilavadenz.",
        "pt": "O comprador não adquire quaisquer direitos, propriedade ou direitos autorais sobre a composição original de terceiros nem sobre a gravação master ou o arranjo de Santilavadenz.",
        "fr": "L’acheteur n’acquiert aucun droit, propriété ou droit d’auteur sur la composition originale de tiers ni sur l’enregistrement master ou l’arrangement de Santilavadenz."
    },
    "7. Ownership and Representation": {
        "es": "7. Propiedad y representación",
        "pt": "7. Propriedade e representação",
        "fr": "7. Propriété et représentation"
    },
    "Santilavadenz is the artistic name of Santiago Lavadenz Pacheco. While Santiago Lavadenz Pacheco is under 18 years of age, purchases through the store are processed through an account managed by his legal representative, who handles the commercial and administrative aspects of the store on his behalf. This administrative arrangement does not transfer authorship or intellectual property ownership of Santilavadenz's original works.": {
        "es": "Santilavadenz es el nombre artístico de Santiago Lavadenz Pacheco. Mientras Santiago Lavadenz Pacheco sea menor de 18 años, las compras realizadas a través de la tienda se procesan mediante una cuenta gestionada por su representante legal, quien se encarga de los aspectos comerciales y administrativos de la tienda en su nombre. Esta estructura administrativa no transfiere la autoría ni la propiedad intelectual de las obras originales de Santilavadenz.",
        "pt": "Santilavadenz é o nome artístico de Santiago Lavadenz Pacheco. Enquanto Santiago Lavadenz Pacheco tiver menos de 18 anos, as compras realizadas pela loja são processadas por meio de uma conta administrada por seu representante legal, que cuida dos aspectos comerciais e administrativos da loja em seu nome. Esse arranjo administrativo não transfere a autoria nem a propriedade intelectual das obras originais de Santilavadenz.",
        "fr": "Santilavadenz est le nom artistique de Santiago Lavadenz Pacheco. Tant que Santiago Lavadenz Pacheco a moins de 18 ans, les achats effectués via la boutique sont traités par l’intermédiaire d’un compte géré par son représentant légal, qui s’occupe en son nom des aspects commerciaux et administratifs de la boutique. Cet arrangement administratif ne transfère ni la paternité ni la propriété intellectuelle des œuvres originales de Santilavadenz."
    },
    "8. Changes to Products": {
        "es": "8. Modificaciones de los productos",
        "pt": "8. Alterações nos produtos",
        "fr": "8. Modifications des produits"
    },
    "Santilavadenz reserves the right to add, modify, update, or discontinue digital products offered through the store. Changes to a product do not affect the rights granted to buyers for products they have already purchased.": {
        "es": "Santilavadenz se reserva el derecho de añadir, modificar, actualizar o retirar productos digitales ofrecidos a través de la tienda. Los cambios en un producto no afectan los derechos concedidos a los compradores sobre productos que ya hayan adquirido.",
        "pt": "Santilavadenz reserva-se o direito de adicionar, modificar, atualizar ou descontinuar produtos digitais oferecidos pela loja. As alterações em um produto não afetam os direitos concedidos aos compradores sobre produtos que já tenham adquirido.",
        "fr": "Santilavadenz se réserve le droit d’ajouter, de modifier, de mettre à jour ou d’arrêter les produits numériques proposés par l’intermédiaire de la boutique. Les modifications apportées à un produit n’affectent pas les droits accordés aux acheteurs pour les produits qu’ils ont déjà achetés."
    },
    "9. Contact": {
        "es": "9. Contacto",
        "pt": "9. Contato",
        "fr": "9. Contact"
    },
    "For questions regarding purchases, downloads, permissions, licensing, or these Terms & Conditions, please contact:": {
        "es": "Si tienes preguntas sobre compras, descargas, permisos, licencias o estos Términos y condiciones, ponte en contacto con:",
        "pt": "Para dúvidas sobre compras, downloads, permissões, licenciamento ou estes Termos e condições, entre em contato com:",
        "fr": "Pour toute question concernant les achats, téléchargements, autorisations, licences ou les présentes Conditions générales, veuillez contacter :"
    },
    "By purchasing a product from the Santilavadenz store, you acknowledge that you have read, understood, and agreed to these Terms & Conditions.": {
        "es": "Al comprar un producto de la tienda de Santilavadenz, reconoces que has leído, comprendido y aceptado estos Términos y condiciones.",
        "pt": "Ao comprar um produto da loja Santilavadenz, você reconhece que leu, entendeu e concordou com estes Termos e condições.",
        "fr": "En achetant un produit de la boutique Santilavadenz, vous reconnaissez avoir lu, compris et accepté les présentes Conditions générales."
    },
    "“Velune — Santilavadenz”": {
        "es": "“Velune — Santilavadenz”",
        "pt": "“Velune — Santilavadenz”",
        "fr": "“Velune — Santilavadenz”"
    },
    "“[Song Title] — Santilavadenz”": {
        "es": "“[Título de la canción] — Santilavadenz”",
        "pt": "“[Título da música] — Santilavadenz”",
        "fr": "“[Titre de la chanson] — Santilavadenz”"
    },
    "“[Song Title] (Original by [Composer/Artist]) — Performed/Arranged by Santilavadenz”": {
        "es": "“[Título de la canción] (Original de [Compositor/Artista]) — Interpretado/Arreglado por Santilavadenz”",
        "pt": "“[Título da música] (Original de [Compositor/Artista]) — Interpretado/Arranjado por Santilavadenz”",
        "fr": "“[Titre de la chanson] (Original de [Compositeur/Artiste]) — Interprété/Arrangé par Santilavadenz”"
    },

    "Video MP4 · 4K": {
        "es": "Video MP4 · 4K",
        "pt": "Vídeo MP4 · 4K",
        "fr": "Vidéo MP4 · 4K"
    },
    "VELUNE — Piano Performance Video": {
        "es": "VELUNE — Video de interpretación al piano",
        "pt": "VELUNE — Vídeo de performance ao piano",
        "fr": "VELUNE — Vidéo d’interprétation au piano"
    },
    ", featuring an exclusive interpretation with a very brief additional passage at the end that is not present in the original version. As always, the recording preserves the natural sounds that occur during the performance, maintaining the authenticity of the original take.": {
        "es": ", con una interpretación exclusiva que incluye un pasaje adicional muy breve al final, que no está presente en la versión original. Como siempre, la grabación conserva los sonidos naturales que surgen durante la interpretación, manteniendo la autenticidad de la toma original.",
        "pt": ", com uma interpretação exclusiva que inclui um trecho adicional muito breve no final, que não está presente na versão original. Como sempre, a gravação preserva os sons naturais que surgem durante a performance, mantendo a autenticidade da gravação original.",
        "fr": ", avec une interprétation exclusive comprenant un très bref passage supplémentaire à la fin, absent de la version originale. Comme toujours, l’enregistrement conserve les sons naturels produits pendant l’interprétation, préservant l’authenticité de la prise originale."
    },
    "Available Soon": {
        "es": "Disponible próximamente",
        "pt": "Disponível em breve",
        "fr": "Bientôt disponible"
    },
    "Velune — Video": {
        "es": "Velune — Video",
        "pt": "Velune — Vídeo",
        "fr": "Velune — Vidéo"
    },
    "Serune — Video": {
        "es": "Serune — Video",
        "pt": "Serune — Vídeo",
        "fr": "Serune — Vidéo"
    },
    "Full performance": {
        "es": "Interpretación completa",
        "pt": "Performance completa",
        "fr": "Performance intégrale"
    },
    "Video 4K · 60 FPS": {
        "es": "Video 4K · 60 FPS",
        "pt": "Vídeo 4K · 60 FPS",
        "fr": "Vidéo 4K · 60 FPS"
    },
    "The performance video is currently being prepared and will be available here soon.": {
        "es": "El video de la interpretación se está preparando y estará disponible aquí próximamente.",
        "pt": "O vídeo da performance está sendo preparado e estará disponível aqui em breve.",
        "fr": "La vidéo de la performance est en cours de préparation et sera bientôt disponible ici."
    }
,

    "Exclusive Video Performance": {
        "es": "Interpretación exclusiva en video",
        "pt": "Performance exclusiva em vídeo",
        "fr": "Interprétation vidéo exclusive"
    },
    "Exclusive performance recording": {
        "es": "Grabación exclusiva de la interpretación",
        "pt": "Gravação exclusiva da performance",
        "fr": "Enregistrement exclusif de l’interprétation"
    },
    "Exclusive video performances of original compositions and selected arrangements, preserving the details and atmosphere of the original session.": {
        "es": "Interpretaciones exclusivas en video de composiciones originales y arreglos seleccionados, que conservan los detalles y la atmósfera de la sesión original.",
        "pt": "Performances exclusivas em vídeo de composições originais e arranjos selecionados, preservando os detalhes e a atmosfera da sessão original.",
        "fr": "Des interprétations vidéo exclusives de compositions originales et d’arrangements sélectionnés, qui préservent les détails et l’atmosphère de la session originale."
    },
    "Purchasing a video does not transfer or grant any ownership, copyright, intellectual property, or other rights in the composition, arrangement, or recording.": {
        "es": "La compra de un video no transfiere ni concede derechos de propiedad, derechos de autor, propiedad intelectual ni otros derechos sobre la composición, el arreglo o la grabación.",
        "pt": "A compra de um vídeo não transfere nem concede direitos de propriedade, direitos autorais, propriedade intelectual ou quaisquer outros direitos sobre a composição, o arranjo ou a gravação.",
        "fr": "L’achat d’une vidéo ne transfère ni ne confère aucun droit de propriété, droit d’auteur, droit de propriété intellectuelle ou autre droit sur la composition, l’arrangement ou l’enregistrement."
    },
    "Available now": {
        "es": "Disponible ahora",
        "pt": "Disponível agora",
        "fr": "Disponible maintenant"
    },
    "4K recording": {
        "es": "Grabación en 4K",
        "pt": "Gravação em 4K",
        "fr": "Enregistrement 4K"
    },
    "High-quality audio": {
        "es": "Audio de alta calidad",
        "pt": "Áudio de alta qualidade",
        "fr": "Audio de haute qualité"
    },
    "A video of my original piano composition": {
        "es": "Un video de mi composición original para piano",
        "pt": "Um vídeo da minha composição original para piano",
        "fr": "Une vidéo de ma composition originale pour piano"
    },
    "Original composition & piano performance by Santilavadenz.": {
        "es": "Composición original e interpretación al piano por Santilavadenz.",
        "pt": "Composição original e performance ao piano por Santilavadenz.",
        "fr": "Composition originale et interprétation au piano par Santilavadenz."
    },
    "Noir — Video": {
        "es": "Noir — Video",
        "pt": "Noir — Vídeo",
        "fr": "Noir — Vidéo"
    },
    "Piano arrangement & performance by Santilavadenz": {
        "es": "Arreglo para piano e interpretación por Santilavadenz",
        "pt": "Arranjo para piano e performance por Santilavadenz",
        "fr": "Arrangement pour piano et interprétation par Santilavadenz"
    },
    "Original song by anoufie.": {
        "es": "Canción original de anoufie.",
        "pt": "Canção original de anoufie.",
        "fr": "Chanson originale d’anoufie."
    },
    "Digital product · Secure checkout via Payhip": {
        "es": "Producto digital · Pago seguro a través de Payhip",
        "pt": "Produto digital · Pagamento seguro via Payhip",
        "fr": "Produit numérique · Paiement sécurisé via Payhip"
    },
    "Piano performance": {
        "es": "Interpretación al piano",
        "pt": "Performance ao piano",
        "fr": "Interprétation au piano"
    },
    "The master recording is currently being finalized.": {
        "es": "La grabación máster se está finalizando actualmente.",
        "pt": "A gravação master está sendo finalizada no momento.",
        "fr": "L’enregistrement master est en cours de finalisation."
    },
    "Unavailable": {
        "es": "No disponible",
        "pt": "Indisponível",
        "fr": "Indisponible"
    },
    "What started as a passion for playing and creating music slowly became something much bigger... turning emotions into music and sharing them with the world.": {
        "es": "Lo que comenzó como una pasión por tocar y crear música poco a poco se convirtió en algo mucho más grande... transformar emociones en música y compartirlas con el mundo.",
        "pt": "O que começou como uma paixão por tocar e criar música aos poucos se tornou algo muito maior... transformar emoções em música e compartilhá-las com o mundo.",
        "fr": "Ce qui a commencé comme une passion pour jouer et créer de la musique est peu à peu devenu quelque chose de bien plus grand... transformer les émotions en musique et les partager avec le monde."
    },
    "Terms & Conditions": {
        "es": "Términos y condiciones",
        "pt": "Termos e condições",
        "fr": "Conditions générales"
    },
    "Privacy Policy": {
        "es": "Política de privacidad",
        "pt": "Política de privacidade",
        "fr": "Politique de confidentialité"
    }
};

    const languageStorageKey = 'santilavadenz-language';
    const supportedLanguages = ['en', 'es', 'pt', 'fr'];
    const languageLabels = { en: 'EN', es: 'ES', pt: 'PT', fr: 'FR' };
    const languageCodes = { en: 'en', es: 'es', pt: 'pt', fr: 'fr' };
    const languageTitleTranslations = {
        en: 'santilavadenz | Pianist & Composer',
        es: 'santilavadenz | Pianista y compositor',
        pt: 'santilavadenz | Pianista e compositor',
        fr: 'santilavadenz | Pianiste et compositeur'
    };

    const languageAttributeTranslations = {
        'Language': { es: 'Idioma', pt: 'Idioma', fr: 'Langue' },
        'Velune single cover': { es: 'Portada del sencillo Velune', pt: 'Capa do single Velune', fr: 'Pochette du single Velune' },
        'Your Name': { es: 'Tu nombre', pt: 'Seu nome', fr: 'Votre nom' },
        'How can we collaborate?': { es: '¿Cómo podemos colaborar?', pt: 'Como podemos colaborar?', fr: 'Comment pouvons-nous collaborer ?' },
        'Abrir menú': { pt: 'Abrir menu', fr: 'Ouvrir le menu' },
        'Cerrar': { pt: 'Fechar', fr: 'Fermer' },
        'Bajar': { pt: 'Rolar para baixo', fr: 'Faire défiler vers le bas' },
        'Play': { es: 'Reproducir', pt: 'Reproduzir', fr: 'Lire' },
        'Pause': { es: 'Pausar', pt: 'Pausar', fr: 'Mettre en pause' },
        'Pause video': { es: 'Pausar video', pt: 'Pausar vídeo', fr: 'Mettre la vidéo en pause' },
        'Play video': { es: 'Reproducir video', pt: 'Reproduzir vídeo', fr: 'Lire la vidéo' },
        'Restart video': { es: 'Reiniciar video', pt: 'Reiniciar vídeo', fr: 'Redémarrer la vidéo' },
        'Fullscreen': { es: 'Pantalla completa', pt: 'Tela cheia', fr: 'Plein écran' },
        'Exit fullscreen': { es: 'Salir de pantalla completa', pt: 'Sair da tela cheia', fr: 'Quitter le plein écran' },
        'Back to card': { es: 'Volver a la tarjeta', pt: 'Voltar ao cartão', fr: 'Retour à la carte' },
        'Buy the Noir video performance for US$10.99': {
            es: 'Comprar el video de la interpretación de Noir por US$10.99',
            pt: 'Comprar o vídeo da performance de Noir por US$10.99',
            fr: 'Acheter la vidéo de la performance de Noir pour US$10.99'
        },
        'Buy the Velune piano performance video for $15.99': {
            es: 'Comprar el video de la interpretación al piano de Velune por $15.99',
            pt: 'Comprar o vídeo da performance ao piano de Velune por $15.99',
            fr: 'Acheter la vidéo de l’interprétation au piano de Velune pour 15,99 $'
        }
    };

    // Share one lookup for visible text, accessible names and dynamic controls.
    const translationIndex = new Map();
    for (const [key, value] of Object.entries({ ...languageAttributeTranslations, ...siteTranslations })) {
        translationIndex.set(key.toLocaleLowerCase('en'), value);
    }
    function translateSiteString(value, language) {
        const entry = siteTranslations[value] || languageAttributeTranslations[value]
            || translationIndex.get(value.toLocaleLowerCase('en'));
        const translated = entry?.[language] || value;
        if (translated !== value && value === value.toLocaleUpperCase('en')
            && /[A-Z]/.test(value)) return translated.toLocaleUpperCase(language);
        return translated;
    }

    function getStoredLanguage() {
        try {
            const savedLanguage = localStorage.getItem(languageStorageKey);
            return supportedLanguages.includes(savedLanguage) ? savedLanguage : 'en';
        } catch (error) {
            return 'en';
        }
    }

    function translateVisibleText(language) {
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode(node) {
                    const parent = node.parentElement;
                    if (!parent || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parent.tagName)) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return node.nodeValue.trim()
                        ? NodeFilter.FILTER_ACCEPT
                        : NodeFilter.FILTER_REJECT;
                }
            }
        );

        const textNodes = [];
        let node;
        while ((node = walker.nextNode())) {
            textNodes.push(node);
        }

        textNodes.forEach(textNode => {
            if (!textNode.__santilavadenzOriginal) {
                textNode.__santilavadenzOriginal = textNode.nodeValue;
            }

            const originalValue = textNode.__santilavadenzOriginal;
            const trimmedOriginal = originalValue.trim();
            const translation = translateSiteString(trimmedOriginal, language);

            const leadingWhitespace = originalValue.match(/^\s*/)[0];
            const trailingWhitespace = originalValue.match(/\s*$/)[0];
            textNode.nodeValue = leadingWhitespace + translation + trailingWhitespace;
        });
    }

    function translateAttributes(language) {
        const attributes = ['placeholder', 'aria-label', 'alt', 'title'];
        document.querySelectorAll('[placeholder], [aria-label], [alt], [title]').forEach(element => {
            attributes.forEach(attribute => {
                if (!element.hasAttribute(attribute)) return;
                const storageAttribute = 'data-i18n-original-' + attribute;
                const originalValue = element.getAttribute(storageAttribute) ?? element.getAttribute(attribute);
                if (!element.hasAttribute(storageAttribute)) element.setAttribute(storageAttribute, originalValue);
                const duration = /^Duration (\d+:\d+)$/.exec(originalValue);
                const count = /^(\d+) of (\d+)$/.exec(originalValue);
                const suffix = language === 'es' ? 'de' : language === 'pt' ? 'de' : language === 'fr' ? 'sur' : 'of';
                const durationLabel = { es: 'Duración', pt: 'Duração', fr: 'Durée', en: 'Duration' };
                const translated = duration ? durationLabel[language] + ' ' + duration[1]
                    : count ? count[1] + ' ' + suffix + ' ' + count[2]
                    : translateSiteString(originalValue, language);
                if (element.getAttribute(attribute) !== translated) element.setAttribute(attribute, translated);
            });
        });
    }

    function applyLanguage(language) {
        if (!supportedLanguages.includes(language)) language = 'en';

        translateVisibleText(language);
        translateAttributes(language);

        document.documentElement.lang = languageCodes[language];
        document.title = languageTitleTranslations[language];
        document.dispatchEvent(new Event('site-language-change'));

        document.querySelectorAll('.language-current').forEach(currentLanguage => {
            currentLanguage.textContent = languageLabels[language];
        });

        try {
            localStorage.setItem(languageStorageKey, language);
        } catch (error) {
            // El sitio sigue funcionando aunque localStorage no esté disponible.
        }
    }

    onSiteDomReady(() => {
        const languageSelectors = document.querySelectorAll('[data-language-selector]');
        const languageOptions = document.querySelectorAll('.language-option');

        languageSelectors.forEach(languageSelector => {
            const languageSelectorBtn = languageSelector.querySelector('.language-selector-btn');
            const languageMenu = languageSelector.querySelector('.language-menu');

            if (languageSelectorBtn && languageMenu) {
                const closeLanguageMenu = () => {
                    languageMenu.classList.add('hidden');
                    languageSelectorBtn.setAttribute('aria-expanded', 'false');
                };

                languageSelectorBtn.addEventListener('click', (event) => {
                    event.stopPropagation();
                    const isOpen = !languageMenu.classList.contains('hidden');
                    if (isOpen) {
                        closeLanguageMenu();
                    } else {
                        languageSelectors.forEach(otherSelector => {
                            const otherMenu = otherSelector.querySelector('.language-menu');
                            const otherBtn = otherSelector.querySelector('.language-selector-btn');
                            if (otherMenu && otherMenu !== languageMenu) otherMenu.classList.add('hidden');
                            if (otherBtn && otherBtn !== languageSelectorBtn) otherBtn.setAttribute('aria-expanded', 'false');
                        });
                        languageMenu.classList.remove('hidden');
                        languageSelectorBtn.setAttribute('aria-expanded', 'true');
                    }
                });
            }
        });

        languageOptions.forEach(option => {
            option.addEventListener('click', () => {
                applyLanguage(option.dataset.lang);
                languageSelectors.forEach(languageSelector => {
                    const languageMenu = languageSelector.querySelector('.language-menu');
                    const languageSelectorBtn = languageSelector.querySelector('.language-selector-btn');
                    if (languageMenu) languageMenu.classList.add('hidden');
                    if (languageSelectorBtn) languageSelectorBtn.setAttribute('aria-expanded', 'false');
                });
            });
        });

        document.addEventListener('click', (event) => {
            languageSelectors.forEach(languageSelector => {
                if (!languageSelector.contains(event.target)) {
                    const languageMenu = languageSelector.querySelector('.language-menu');
                    const languageSelectorBtn = languageSelector.querySelector('.language-selector-btn');
                    if (languageMenu) languageMenu.classList.add('hidden');
                    if (languageSelectorBtn) languageSelectorBtn.setAttribute('aria-expanded', 'false');
                }
            });
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                languageSelectors.forEach(languageSelector => {
                    const languageMenu = languageSelector.querySelector('.language-menu');
                    const languageSelectorBtn = languageSelector.querySelector('.language-selector-btn');
                    if (languageMenu) languageMenu.classList.add('hidden');
                    if (languageSelectorBtn) languageSelectorBtn.setAttribute('aria-expanded', 'false');
                });
            }
        });

        applyLanguage(getStoredLanguage());
    });

;

    // Centralized media priority is available before any player controls can run.
    window.SantilavaPlayback = (() => {
        const mediaSelector = 'audio, video';
        const managedRequests = new WeakMap();
        let activeMedia = null;
        let requestId = 0;

        const allMedia = () => Array.from(document.querySelectorAll(mediaSelector));
        const pauseOthers = (current) => {
            allMedia().forEach(media => {
                if (media !== current && !media.paused) media.pause();
            });
        };

        function play(media) {
            if (!(media instanceof HTMLMediaElement)) return Promise.reject(new TypeError('Expected an audio or video element'));
            const intent = ++requestId;
            activeMedia = media;
            managedRequests.set(media, intent);
            pauseOthers(media);

            let attempt;
            try {
                attempt = media.play();
            } catch (error) {
                if (activeMedia === media && requestId === intent) {
                    activeMedia = null;
                    requestId++;
                }
                return Promise.reject(error);
            }

            return Promise.resolve(attempt).then(value => {
                // A newer request for the same media may already be playing.
                // Do not let the older promise pause that newer attempt.
                if (activeMedia !== media) media.pause();
                return value;
            }, error => {
                if (activeMedia === media && requestId === intent) {
                    activeMedia = null;
                    requestId++;
                }
                throw error;
            });
        }

        function enforceSinglePlayback(event) {
            const media = event.target;
            if (!(media instanceof HTMLMediaElement)) return;
            const intent = managedRequests.get(media);

            if (intent !== undefined) {
                if (activeMedia !== media || intent !== requestId) {
                    if (media instanceof HTMLVideoElement && !activeMedia) {
                        activeMedia = media;
                        managedRequests.set(media, ++requestId);
                    } else {
                        media.pause();
                        return;
                    }
                }
            } else if (activeMedia !== media) {
                activeMedia = media;
                requestId++;
            }

            pauseOthers(media);
        }

        function releasePlayback(event) {
            const media = event.target;
            // A pause event from the previous source can arrive after a new
            // play request on the same element. It must not invalidate that request.
            if (!(media instanceof HTMLMediaElement) || activeMedia !== media || (!media.paused && !media.ended)) return;
            activeMedia = null;
            requestId++;
        }

        function pauseVideos() {
            const videos = Array.from(document.querySelectorAll('video'));
            const activeVideo = activeMedia instanceof HTMLVideoElement && videos.includes(activeMedia);
            if (activeVideo) {
                activeMedia = null;
                requestId++;
            }
            videos.forEach(video => {
                if (!video.paused) video.pause();
            });
        }

        document.addEventListener('play', enforceSinglePlayback, true);
        document.addEventListener('playing', enforceSinglePlayback, true);
        document.addEventListener('pause', releasePlayback, true);
        document.addEventListener('ended', releasePlayback, true);

        const musicEntrySelector = '.hero-listen-trigger, .nav-music-trigger, .mobile-music-trigger, #open-player';
        const pauseVideoOnMusicEntry = event => {
            const target = event.target instanceof Element ? event.target.closest(musicEntrySelector) : null;
            if (target) pauseVideos();
        };
        document.addEventListener('pointerdown', pauseVideoOnMusicEntry, true);
        document.addEventListener('click', pauseVideoOnMusicEntry, true);
        window.addEventListener('santilava:hero-player-request', pauseVideos);
        window.addEventListener('santilava:open-player', pauseVideos);

        return Object.freeze({ play, pauseVideos });
    })();

;

    onSiteDomReady(() => {
        let activeScrollFrame = null;
        let activeScrollBehavior = null;
        let activeNavigationReveal = null;
        let scrollRequestId = 0;
        let navigationInFlight = false;

        const restoreActiveScrollBehavior = () => {
            if (!activeScrollBehavior) return;
            if (activeScrollBehavior.value) {
                document.documentElement.style.setProperty(
                    'scroll-behavior',
                    activeScrollBehavior.value,
                    activeScrollBehavior.priority
                );
            } else {
                document.documentElement.style.removeProperty('scroll-behavior');
            }
            activeScrollBehavior = null;
        };

        const cancelSectionScroll = () => {
            navigationInFlight = false;
            scrollRequestId += 1;
            if (activeScrollFrame !== null) {
                window.cancelAnimationFrame(activeScrollFrame);
                activeScrollFrame = null;
            }
            restoreActiveScrollBehavior();
            if (activeNavigationReveal) {
                activeNavigationReveal.classList.remove('mobile-navigation-target');
                activeNavigationReveal = null;
            }
        };

        const navigationTransition = document.getElementById('navigation-transition');
        const navigationBar = document.getElementById('navbar');
        const navigationMenu = document.getElementById('mobile-menu');
        const navigationLinks = [...document.querySelectorAll('[data-nav-target]')];
        const navigationSectionIds = {
            music: 'musica',
            store: 'partituras',
            story: 'sobre-mi',
            contact: 'contacto'
        };
        const navigationThemeForHref = href => ({
            '#latest-releases': 'music',
            '#musica': 'music',
            '#store-heading': 'store',
            '#partituras': 'store',
            '#sobre-mi': 'story',
            '#contacto': 'contact'
        }[href] || null);
        let navigationTransitionTimer = 0;

        const setNavigationState = theme => {
            if (!theme) return;
            if (navigationBar) navigationBar.dataset.currentSection = theme;
            if (navigationMenu) navigationMenu.dataset.menuTheme = theme;
            navigationLinks.forEach(link => {
                if (link.dataset.navTarget === theme) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        };

        const playNavigationTransition = (href, fromMobileMenu = false) => {
            const theme = navigationThemeForHref(href);
            if (!theme) return;
            setNavigationState(theme);
            if (!navigationTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

            window.clearTimeout(navigationTransitionTimer);
            navigationTransition.classList.remove('is-active');
            navigationTransition.dataset.theme = theme;
            if (fromMobileMenu && window.matchMedia('(max-width: 767.98px)').matches) {
                navigationTransition.dataset.mobileMenuMotion = theme;
            } else {
                delete navigationTransition.dataset.mobileMenuMotion;
            }
            // Commit the new destination before starting its animation, even
            // when two navigation links are pressed in quick succession.
            void navigationTransition.offsetWidth;
            navigationTransition.classList.add('is-active');
            navigationTransitionTimer = window.setTimeout(() => {
                navigationTransition.classList.remove('is-active');
                delete navigationTransition.dataset.mobileMenuMotion;
            }, fromMobileMenu && window.matchMedia('(max-width: 767.98px)').matches ? 460 : 620);
        };

        navigationLinks.forEach(link => {
            const setMenuTone = () => {
                if (navigationMenu && link.dataset.navTarget) navigationMenu.dataset.menuTheme = link.dataset.navTarget;
            };
            link.addEventListener('focus', setMenuTone);
            link.addEventListener('pointerenter', event => {
                if (event.pointerType !== 'touch') setMenuTone();
            });
        });

        const navigationSections = Object.entries(navigationSectionIds)
            .map(([theme, id]) => ({ theme, element: document.getElementById(id) }))
            .filter(item => item.element);
        if ('IntersectionObserver' in window && navigationSections.length) {
            const refreshNavigationState = () => {
                if (navigationInFlight) return;
                const focusY = window.innerHeight * 0.43;
                const closestSection = navigationSections.reduce((nearest, item) => {
                    const rect = item.element.getBoundingClientRect();
                    const distance = focusY < rect.top ? rect.top - focusY
                        : focusY > rect.bottom ? focusY - rect.bottom : 0;
                    return distance < nearest.distance ? { ...item, distance } : nearest;
                }, { ...navigationSections[0], distance: Infinity });
                setNavigationState(closestSection.theme);
            };
            const navigationObserver = new IntersectionObserver(refreshNavigationState, {
                root: null,
                rootMargin: '-35% 0px -50% 0px',
                threshold: 0
            });
            navigationSections.forEach(item => navigationObserver.observe(item.element));
        }

        const navigateToSection = (href, instant = false, preserveHash = false, fromMobileMenu = false) => {
            cancelSectionScroll();
            const currentScrollRequestId = scrollRequestId;
            const requestedTarget = document.getElementById(href.slice(1));
            const storeStartTarget = href === '#store-heading'
                ? document.getElementById('partituras')
                : null;
            const target = storeStartTarget || requestedTarget;
            if (!target) return;
            navigationInFlight = true;
            const destinationTheme = navigationThemeForHref(href);
            setNavigationState(destinationTheme);
            if (navigationTransition && destinationTheme && navigationTransition.dataset.theme !== destinationTheme) {
                window.clearTimeout(navigationTransitionTimer);
                navigationTransition.classList.remove('is-active');
                delete navigationTransition.dataset.mobileMenuMotion;
                navigationTransition.dataset.theme = destinationTheme;
            }

            const mobileViewport = window.matchMedia('(max-width: 767.98px)').matches;
            const revealSource = storeStartTarget ? document.getElementById('store-heading') : target;
            const revealTarget = revealSource?.closest('.reveal-on-scroll');
            let revealOffsetY = 0;
            if (revealTarget) {
                if (mobileViewport) {
                    revealTarget.classList.add('is-visible', 'mobile-navigation-target');
                    activeNavigationReveal = revealTarget;
                    void revealTarget.offsetHeight;
                } else {
                    const transform = window.getComputedStyle(revealTarget).transform;
                    const matrix3d = transform.match(/^matrix3d\((.+)\)$/);
                    const matrix2d = transform.match(/^matrix\((.+)\)$/);
                    if (matrix3d) {
                        revealOffsetY = Number.parseFloat(matrix3d[1].split(',')[13]) || 0;
                    } else if (matrix2d) {
                        revealOffsetY = Number.parseFloat(matrix2d[1].split(',')[5]) || 0;
                    }
                    revealTarget.classList.add('is-visible');
                }
            }

            if (!preserveHash && window.location.hash !== href) window.history.pushState(null, '', href);

            const navbar = document.getElementById('navbar');
            const navbarBottom = navbar ? Math.max(0, navbar.getBoundingClientRect().bottom) : 0;
            const targetTop = target.getBoundingClientRect().top + window.scrollY
                - (storeStartTarget ? 0 : revealOffsetY);
            const storeAnchorGap = 0;
            const storeHeader = storeStartTarget?.querySelector('.store-header');
            const storeHeaderRect = storeHeader?.getBoundingClientRect();
            const availableViewportCenter = navbarBottom + Math.max(0, (window.innerHeight - navbarBottom) / 2);
            const desiredDestination = storeHeaderRect
                ? storeHeaderRect.top + window.scrollY + storeHeaderRect.height / 2 - availableViewportCenter
                : targetTop - navbarBottom - storeAnchorGap;
            const destination = Math.max(0, desiredDestination);
            const root = document.documentElement;
            const originalScrollBehavior = root.style.getPropertyValue('scroll-behavior');
            const originalScrollBehaviorPriority = root.style.getPropertyPriority('scroll-behavior');
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const startY = window.scrollY;
            const distance = destination - startY;
            const duration = (instant || reducedMotion) ? 0 : mobileViewport && fromMobileMenu
                ? Math.min(300, Math.max(190, Math.sqrt(Math.abs(distance)) * 10))
                : mobileViewport
                ? Math.min(360, Math.max(240, Math.sqrt(Math.abs(distance)) * 12))
                : href === '#latest-releases'
                    ? Math.min(700, Math.max(420, Math.sqrt(Math.abs(distance)) * 18))
                    : 480;
            root.style.setProperty('scroll-behavior', 'auto', 'important');

            if (duration === 0 || Math.abs(distance) < 1) {
                window.scrollTo(0, destination);
                navigationInFlight = false;
                if (originalScrollBehavior) {
                    root.style.setProperty('scroll-behavior', originalScrollBehavior, originalScrollBehaviorPriority);
                } else {
                    root.style.removeProperty('scroll-behavior');
                }
                if (activeNavigationReveal) {
                    activeNavigationReveal.classList.remove('mobile-navigation-target');
                    activeNavigationReveal = null;
                }
                return;
            }

            activeScrollBehavior = {
                value: originalScrollBehavior,
                priority: originalScrollBehaviorPriority
            };
            let startTime;
            const animateScroll = timestamp => {
                if (currentScrollRequestId !== scrollRequestId) return;
                if (startTime === undefined) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
                const eased = mobileViewport
                    ? (1 - Math.cos(Math.PI * progress)) / 2
                    : progress < 0.5
                        ? 4 * progress * progress * progress
                        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
                window.scrollTo(0, startY + distance * eased);

                if (progress < 1) {
                    activeScrollFrame = window.requestAnimationFrame(animateScroll);
                } else {
                    window.scrollTo(0, destination);
                    activeScrollFrame = null;
                    navigationInFlight = false;
                    restoreActiveScrollBehavior();
                    if (activeNavigationReveal) {
                        activeNavigationReveal.classList.remove('mobile-navigation-target');
                        activeNavigationReveal = null;
                    }
                }
            };
            activeScrollFrame = window.requestAnimationFrame(animateScroll);
        };

        const scrollStoreViewport = (mode, panelId = null) => {
            const store = document.getElementById('partituras');
            const header = store?.querySelector('.store-header');
            if (!store || !header) return;

            cancelSectionScroll();
            const navbar = document.getElementById('navbar');
            const navbarBottom = navbar ? Math.max(0, navbar.getBoundingClientRect().bottom) : 0;
            const availableViewportCenter = navbarBottom + Math.max(0, (window.innerHeight - navbarBottom) / 2);
            const panel = mode === 'panel' && panelId ? document.getElementById(panelId) : null;
            const rect = header.getBoundingClientRect();
            const desiredDestination = panel
                ? rect.top + window.scrollY - navbarBottom - 18
                : rect.top + window.scrollY + rect.height / 2 - availableViewportCenter;
            const maxDestination = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            const destination = Math.max(0, Math.min(maxDestination, desiredDestination));
            const root = document.documentElement;
            const originalScrollBehavior = root.style.getPropertyValue('scroll-behavior');
            const originalScrollBehaviorPriority = root.style.getPropertyPriority('scroll-behavior');
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const mobileViewport = window.matchMedia('(max-width: 767.98px)').matches;
            const startY = window.scrollY;
            const distance = destination - startY;
            const duration = reducedMotion ? 0 : Math.min(
                mobileViewport ? 460 : 600,
                Math.max(mobileViewport ? 300 : 360, Math.sqrt(Math.abs(distance)) * (mobileViewport ? 17 : 19))
            );
            root.style.setProperty('scroll-behavior', 'auto', 'important');

            if (duration === 0 || Math.abs(distance) < 1) {
                window.scrollTo(0, destination);
                if (originalScrollBehavior) {
                    root.style.setProperty('scroll-behavior', originalScrollBehavior, originalScrollBehaviorPriority);
                } else {
                    root.style.removeProperty('scroll-behavior');
                }
                return;
            }

            activeScrollBehavior = {
                value: originalScrollBehavior,
                priority: originalScrollBehaviorPriority
            };
            const currentScrollRequestId = scrollRequestId;
            let startTime;
            const animateScroll = timestamp => {
                if (currentScrollRequestId !== scrollRequestId) return;
                if (startTime === undefined) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
                const eased = progress < 0.5
                    ? 4 * progress * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
                window.scrollTo(0, startY + distance * eased);
                if (progress < 1) {
                    activeScrollFrame = window.requestAnimationFrame(animateScroll);
                } else {
                    window.scrollTo(0, destination);
                    activeScrollFrame = null;
                    restoreActiveScrollBehavior();
                }
            };
            activeScrollFrame = window.requestAnimationFrame(animateScroll);
        };

        window.addEventListener('santilava:store-viewport', event => {
            scrollStoreViewport(event.detail?.mode, event.detail?.panelId || null);
        });

        document.querySelectorAll('.nav-link-desktop[href^="#"], .hero-action-link[href^="#"], .store-category-nav a[href^="#"]').forEach(link => {
            link.addEventListener('click', event => {
                if (link.classList.contains('hero-listen-trigger') || link.classList.contains('nav-music-trigger')) return;
                event.preventDefault();
                const href = link.getAttribute('href');
                if (link.dataset.navTarget) playNavigationTransition(href);
                navigateToSection(href);
            });
        });

        window.addEventListener('santilava:navigate-to-store', (event) => {
            navigateToSection('#store-heading', event.detail?.instant === true, true);
        });

        window.addEventListener('santilava:navigate-to-section', (event) => {
            const href = event.detail?.href;
            if (typeof href === 'string' && href.startsWith('#') && document.querySelector(href)) {
                navigateToSection(href, event.detail?.instant === true, true);
            }
        });

        const preserveNativeScrollRestore = document.documentElement.dataset.santilavaNativeScrollRestore === 'true';
        delete document.documentElement.dataset.santilavaNativeScrollRestore;

        if (!preserveNativeScrollRestore && window.location.hash === '#latest-releases') {
            const restoreInitialScrollSettings = () => {
                const root = document.documentElement;
                if (Object.prototype.hasOwnProperty.call(root.dataset, 'latestInitialScrollBehavior')) {
                    const behavior = root.dataset.latestInitialScrollBehavior;
                    if (behavior) root.style.scrollBehavior = behavior;
                    else root.style.removeProperty('scroll-behavior');
                    delete root.dataset.latestInitialScrollBehavior;
                }
                if (Object.prototype.hasOwnProperty.call(root.dataset, 'latestInitialScrollRestoration')) {
                    if ('scrollRestoration' in window.history) {
                        window.history.scrollRestoration = root.dataset.latestInitialScrollRestoration;
                    }
                    delete root.dataset.latestInitialScrollRestoration;
                }
            };

            window.addEventListener('pageshow', () => {
                const alignLatestReleases = () => {
                    window.requestAnimationFrame(() => {
                        window.requestAnimationFrame(() => {
                            if (window.location.hash === '#latest-releases') {
                                navigateToSection('#musica', true, true);
                            }
                            restoreInitialScrollSettings();
                        });
                    });
                };

                if (document.fonts && document.fonts.ready) {
                    document.fonts.ready.then(alignLatestReleases, alignLatestReleases);
                } else {
                    alignLatestReleases();
                }
            }, { once: true });
        }

        if (!preserveNativeScrollRestore && window.location.hash === '#store-heading') {
            const restoreInitialScrollSettings = () => {
                const root = document.documentElement;
                if (Object.prototype.hasOwnProperty.call(root.dataset, 'latestInitialScrollBehavior')) {
                    const behavior = root.dataset.latestInitialScrollBehavior;
                    if (behavior) root.style.scrollBehavior = behavior;
                    else root.style.removeProperty('scroll-behavior');
                    delete root.dataset.latestInitialScrollBehavior;
                }
                if (Object.prototype.hasOwnProperty.call(root.dataset, 'latestInitialScrollRestoration')) {
                    if ('scrollRestoration' in window.history) {
                        window.history.scrollRestoration = root.dataset.latestInitialScrollRestoration;
                    }
                    delete root.dataset.latestInitialScrollRestoration;
                }
            };

            window.addEventListener('pageshow', () => {
                const alignStore = () => {
                    window.requestAnimationFrame(() => {
                        window.requestAnimationFrame(() => {
                            if (window.location.hash === '#store-heading') {
                                navigateToSection('#store-heading', true, true);
                            }
                            restoreInitialScrollSettings();
                        });
                    });
                };

                if (document.fonts && document.fonts.ready) {
                    document.fonts.ready.then(alignStore, alignStore);
                } else {
                    alignStore();
                }
            }, { once: true });
        }
       
        // --- 1. AÑO ACTUAL ---
        const currentYear = document.getElementById('current-year');
        if (currentYear) {
            currentYear.textContent = new Date().getFullYear();
        }

        // --- 2. MENÚ MÓVIL ---
       const mobileMenuBtn = document.getElementById('mobile-menu-btn');
       const closeMenuBtn = document.getElementById('close-menu-btn');
       const mobileMenu = document.getElementById('mobile-menu');

       if (mobileMenu && mobileMenuBtn) {
           const mobileViewport = window.matchMedia('(max-width: 767.98px)');
           const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
           const lockedBodyProperties = ['position', 'top', 'left', 'right', 'width', 'overflow'];
           let previousBodyStyles = null;
           let lockedScrollY = 0;
           let closeTimer = 0;
           let closeHandler = null;
           let closing = false;

           const unlockBody = () => {
               if (!previousBodyStyles) return;
               const root = document.documentElement;
               const behavior = root.style.getPropertyValue('scroll-behavior');
               const priority = root.style.getPropertyPriority('scroll-behavior');
               root.style.setProperty('scroll-behavior', 'auto', 'important');
               lockedBodyProperties.forEach(property => { document.body.style[property] = previousBodyStyles[property]; });
               previousBodyStyles = null;
               window.scrollTo(0, lockedScrollY);
               if (behavior) root.style.setProperty('scroll-behavior', behavior, priority);
               else root.style.removeProperty('scroll-behavior');
           };

           const clearCloseWait = () => {
               window.clearTimeout(closeTimer);
               if (closeHandler) mobileMenu.removeEventListener('transitionend', closeHandler);
               closeHandler = null;
           };

           const openMenu = () => {
               if (!mobileViewport.matches || mobileMenu.getAttribute('aria-hidden') === 'false') return;
               cancelSectionScroll();
               clearCloseWait();
               closing = false;
               if (!previousBodyStyles) {
                   lockedScrollY = window.scrollY;
                   previousBodyStyles = Object.fromEntries(lockedBodyProperties.map(property => [property, document.body.style[property]]));
                   Object.assign(document.body.style, { position: 'fixed', top: `-${lockedScrollY}px`, left: '0', right: '0', width: '100%', overflow: 'hidden' });
               }
               mobileMenu.inert = false;
               mobileMenu.setAttribute('aria-hidden', 'false');
               mobileMenuBtn.setAttribute('aria-expanded', 'true');
               mobileMenu.scrollTop = 0;
               closeMenuBtn?.focus({ preventScroll: true });
           };

           const closeMenu = (href = null, openPlayer = false, immediate = false) => {
               if (mobileMenu.getAttribute('aria-hidden') !== 'false' && !closing) return;
               clearCloseWait();
               closing = true;
               mobileMenuBtn.setAttribute('aria-expanded', 'false');
               if (mobileViewport.matches) mobileMenuBtn.focus({ preventScroll: true });
               mobileMenu.setAttribute('aria-hidden', 'true');
               mobileMenu.inert = true;
               const languageMenu = mobileMenu.querySelector('.language-menu');
               const languageButton = mobileMenu.querySelector('.language-selector-btn');
               languageMenu?.classList.add('hidden');
               languageButton?.setAttribute('aria-expanded', 'false');

               const finishClose = () => {
                   if (!closing) return;
                   closing = false;
                   clearCloseWait();
                   unlockBody();
                   if (openPlayer) {
                       window.dispatchEvent(new Event('santilava:open-player'));
                   } else if (href) {
                       playNavigationTransition(href, true);
                       navigateToSection(href, false, false, true);
                   }
               };
               if (immediate || reducedMotion.matches) {
                   finishClose();
                   return;
               }
               closeHandler = event => {
                   if (event.target === mobileMenu && event.propertyName === 'opacity') finishClose();
               };
               mobileMenu.addEventListener('transitionend', closeHandler);
               closeTimer = window.setTimeout(finishClose, 240);
           };

           mobileMenuBtn.addEventListener('click', openMenu);
           closeMenuBtn?.addEventListener('click', () => closeMenu());
           mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
               link.addEventListener('click', event => {
                   const href = link.getAttribute('href');
                   if (!href || !href.startsWith('#') || !document.querySelector(href)) return;
                   event.preventDefault();
                   if (link.dataset.navTarget) setNavigationState(link.dataset.navTarget);
                   if (link.classList.contains('mobile-music-trigger')) closeMenu(null, true);
                   else closeMenu(href);
               });
           });

           document.addEventListener('keydown', event => {
               if (mobileMenu.getAttribute('aria-hidden') !== 'false') return;
               if (event.key === 'Escape') {
                   const languageButton = mobileMenu.querySelector('.language-selector-btn[aria-expanded="true"]');
                   if (languageButton) {
                       languageButton.setAttribute('aria-expanded', 'false');
                       mobileMenu.querySelector('.language-menu')?.classList.add('hidden');
                       languageButton.focus({ preventScroll: true });
                   } else closeMenu();
               } else if (event.key === 'Tab') {
                   const focusable = [...mobileMenu.querySelectorAll('a[href], button:not([disabled])')]
                       .filter(element => element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden');
                   if (!focusable.length) return;
                   const first = focusable[0], last = focusable[focusable.length - 1];
                   if (event.shiftKey && (document.activeElement === first || !mobileMenu.contains(document.activeElement))) {
                       event.preventDefault();
                       last.focus();
                   } else if (!event.shiftKey && (document.activeElement === last || !mobileMenu.contains(document.activeElement))) {
                       event.preventDefault();
                       first.focus();
                   }
               }
           });
           const handleViewportChange = event => {
               if (!event.matches && (mobileMenu.getAttribute('aria-hidden') === 'false' || closing)) closeMenu(null, false, true);
           };
           if (mobileViewport.addEventListener) mobileViewport.addEventListener('change', handleViewportChange);
           else if (mobileViewport.addListener) mobileViewport.addListener(handleViewportChange);

           const syncMenuLabels = () => {
               const labels = {
                   en: ['Navigation', 'Close menu'], es: ['Navegación', 'Cerrar menú'],
                   pt: ['Navegação', 'Fechar menu'], fr: ['Navigation', 'Fermer le menu']
               };
               const language = (document.documentElement.lang || 'en').slice(0, 2);
               const [navigation, close] = labels[language] || labels.en;
               mobileMenu.setAttribute('aria-label', navigation);
               mobileMenu.querySelector('nav')?.setAttribute('aria-label', navigation);
               closeMenuBtn?.setAttribute('aria-label', close);
           };
           syncMenuLabels();
           new MutationObserver(syncMenuLabels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
           window.addEventListener('pagehide', () => {
               if (mobileMenu.getAttribute('aria-hidden') === 'false' || closing) closeMenu(null, false, true);
           });
           mobileMenu.inert = true;
           mobileMenu.setAttribute('aria-hidden', 'true');
       }
        // --- 3. NAVBAR SCROLL (Optimizado con passive event) ---
        const navbar = document.getElementById('navbar');
        if (navbar) {
            let wasScrolled;
            const updateNavbar = () => {
                const scrolled = window.scrollY > 50;
                if (scrolled === wasScrolled) return;
                wasScrolled = scrolled;
                navbar.style.background = scrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(10, 10, 10, 0.85)';
            };
            window.addEventListener('scroll', updateNavbar, { passive: true });
        }

        // --- 4. ANIMACIONES SCROLL ---
        const revealSections = [...document.querySelectorAll('.reveal-on-scroll')].filter(section => !section.closest('#contacto'));
        if ('IntersectionObserver' in window) {
            const observerOptions = { root: null, rootMargin: '0px 0px 80px 0px', threshold: 0.01 };
            const observer = new IntersectionObserver((entries, activeObserver) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        activeObserver.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            revealSections.forEach(section => observer.observe(section));
        } else {
            // Fallback para navegadores antiguos: el contenido no debe quedar oculto.
            revealSections.forEach(section => section.classList.add('is-visible'));
        }

        // Contact uses its own in-view trigger so its entrance begins as the section reaches the screen.
        const contactSection = document.getElementById('contacto');
        if (contactSection) {
            const contactShell = contactSection.querySelector('.contact-shell');
            const contactForm = contactSection.querySelector('.contact-form-wrap');
            const contactTargets = [contactShell, contactForm].filter(Boolean);
            const contactMotionTargets = contactSection.querySelectorAll(
                '.contact-shell, .contact-intro > *, .contact-headline > span, .contact-headline > em, .contact-direct-label, .contact-email, .contact-socials-label, .contact-social-list, .contact-social-link, .contact-form-wrap, .contact-form-heading, .contact-form-fields > div, .contact-form-fields button, .contact-signoff'
            );
            let contactFrame = 0;
            let contactAnimationsArmed = false;

            const revealContactIfInView = () => {
                contactFrame = 0;
                if (!contactAnimationsArmed) return;
                contactTargets.forEach(target => {
                    const bounds = target.getBoundingClientRect();
                    const topLimit = window.innerHeight * .9;
                    const bottomLimit = window.innerHeight * .1;
                    if (bounds.top < topLimit && bounds.bottom > bottomLimit) {
                        target.classList.add('is-visible');
                    }
                });
            };
            const scheduleContactCheck = () => {
                if (contactFrame) return;
                contactFrame = window.requestAnimationFrame(revealContactIfInView);
            };

            contactSection.classList.add('contact-animations-ready');
            // Commit the hidden starting styles before transitions are enabled.
            contactMotionTargets.forEach(target => window.getComputedStyle(target).opacity);

            window.addEventListener('scroll', scheduleContactCheck, { passive: true });
            window.addEventListener('resize', scheduleContactCheck, { passive: true });
            window.addEventListener('pageshow', scheduleContactCheck);
            window.addEventListener('hashchange', scheduleContactCheck);

            window.requestAnimationFrame(() => {
                contactSection.classList.add('contact-animations-armed');
                contactAnimationsArmed = true;
                if ('IntersectionObserver' in window) {
                    const contactObserver = new IntersectionObserver((entries, observer) => {
                        entries.forEach(entry => {
                            if (!entry.isIntersecting) return;
                            entry.target.classList.add('is-visible');
                            observer.unobserve(entry.target);
                        });
                    }, { root: null, rootMargin: '-48px 0px -48px 0px', threshold: 0.01 });
                    contactTargets.forEach(target => contactObserver.observe(target));
                } else {
                    contactTargets.forEach(target => target.classList.add('is-visible'));
                }
                scheduleContactCheck();
            });
            window.setTimeout(scheduleContactCheck, 250);
        }

        // --- 5. REPRODUCTOR DE AUDIO ---
        const audio = document.getElementById('audio-player');
        const playBtn = document.getElementById('play-btn');
       
        if (audio && playBtn) {
            const playIcon = playBtn.querySelector('svg path');
            const releasePlayer = playBtn.closest('.release-player');
            const progressBar = document.getElementById('progress-bar');
            const progressActive = document.getElementById('progress-active');
            const timeDisplay = document.getElementById('time-display');

            function formatTime(seconds) {
                if (isNaN(seconds)) return '0:00';
                const minutes = Math.floor(seconds / 60);
                const remainingSeconds = Math.floor(seconds % 60);
                return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
            }

            const updatePlayButton = () => {
                const isPlaying = !audio.paused && !audio.ended;
                if (playIcon) {
                    playIcon.setAttribute('d', isPlaying
                        ? 'M6 4h4v16H6zM14 4h4v16h-4z'
                        : 'M8 5v14l11-7z');
                }
                playBtn.setAttribute('aria-label', translateSiteString(isPlaying ? 'Pause' : 'Play', document.documentElement.lang.slice(0, 2)));
                playBtn.classList.toggle('is-playing', isPlaying);
                if (releasePlayer) releasePlayer.classList.toggle('is-playing', isPlaying);
                if (progressActive) progressActive.classList.toggle('is-playing', isPlaying);
            };

            audio.addEventListener('loadedmetadata', () => {
                if (timeDisplay) timeDisplay.textContent = `0:00 / ${formatTime(audio.duration)}`;
            });
            document.addEventListener('site-language-change', updatePlayButton);
            audio.addEventListener('play', updatePlayButton);
            audio.addEventListener('pause', updatePlayButton);
            audio.addEventListener('ended', updatePlayButton);
            audio.addEventListener('error', () => {
                updatePlayButton();
                if (timeDisplay) timeDisplay.textContent = '0:00 / 0:00';
            });

            playBtn.addEventListener('click', () => {
                if (audio.paused) {
                    const playAttempt = window.SantilavaPlayback.play(audio);
                    // Algunos navegadores pueden rechazar la reproducción por política o por archivo ausente.
                    if (playAttempt && typeof playAttempt.catch === 'function') {
                        playAttempt.catch(() => updatePlayButton());
                    }
                } else {
                    audio.pause();
                }
            });

            audio.addEventListener('timeupdate', () => {
                if (!audio.duration) return;
                const progressPercent = (audio.currentTime / audio.duration) * 100;
                if (progressBar) progressBar.value = progressPercent;
                if (progressActive) progressActive.style.width = `${progressPercent}%`;
                if (timeDisplay) timeDisplay.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
            });

            if (progressBar) {
                progressBar.addEventListener('input', (e) => {
                    if (!audio.duration) return;
                    const seekTime = (e.target.value / 100) * audio.duration;
                    audio.currentTime = seekTime;
                });
            }

            audio.addEventListener('ended', () => {
              if (playIcon) {
    playIcon.setAttribute(
        'd',
        'M8 5v14l11-7z'
    );
}
                if (progressBar) progressBar.value = 0;
                if (progressActive) progressActive.style.width = '0%';
                audio.currentTime = 0;
                if (timeDisplay) timeDisplay.textContent = `0:00 / ${formatTime(audio.duration)}`;
            });
        }

        // --- 6. MODAL DE TÉRMINOS Y CONDICIONES ---
        const termsModal = document.getElementById('terms-modal');
        const termsContent = document.getElementById('terms-content');
        const closeTermsBtn = document.getElementById('close-terms-btn');
        const openTermsBtn = document.getElementById('open-terms-btn');

        if (openTermsBtn && termsModal && termsContent && closeTermsBtn) {
            let termsMotionId = 0;
            let termsCloseTimer = 0;
            let termsOpenFrame = 0;
            let previousTermsFocus = null;
            let previousBodyOverflow = null;

            const restoreTermsBodyOverflow = () => {
                if (previousBodyOverflow === null) return;
                document.body.style.overflow = previousBodyOverflow;
                previousBodyOverflow = null;
            };

            openTermsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (termsCloseTimer) window.clearTimeout(termsCloseTimer);
                termsCloseTimer = 0;
                if (termsOpenFrame) window.cancelAnimationFrame(termsOpenFrame);
                const motionId = ++termsMotionId;
                if (termsModal.classList.contains('hidden')) {
                    previousTermsFocus = document.activeElement;
                    previousBodyOverflow = document.body.style.overflow;
                }
                termsModal.classList.remove('hidden');
                termsModal.classList.add('flex');
                termsModal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
                termsOpenFrame = window.requestAnimationFrame(() => {
                    if (motionId !== termsMotionId || termsModal.classList.contains('hidden')) return;
                    termsModal.classList.remove('opacity-0');
                    termsContent.classList.remove('scale-95');
                    termsContent.classList.add('scale-100');
                    termsOpenFrame = 0;
                });
                closeTermsBtn.focus({ preventScroll: true });
            });

            const closeTerms = () => {
                if (termsModal.classList.contains('hidden') || termsModal.classList.contains('opacity-0')) return;
                const motionId = ++termsMotionId;
                termsModal.classList.add('opacity-0');
                termsContent.classList.remove('scale-100');
                termsContent.classList.add('scale-95');

                let finished = false;
                const finishClose = () => {
                    if (finished || motionId !== termsMotionId) return;
                    finished = true;
                    window.clearTimeout(termsCloseTimer);
                    termsCloseTimer = 0;
                    termsModal.removeEventListener('transitionend', onTransitionEnd);
                    termsModal.classList.remove('flex');
                    termsModal.classList.add('hidden');
                    termsModal.setAttribute('aria-hidden', 'true');
                    restoreTermsBodyOverflow();
                    const focusTarget = previousTermsFocus instanceof HTMLElement && previousTermsFocus.isConnected
                        ? previousTermsFocus
                        : openTermsBtn;
                    previousTermsFocus = null;
                    focusTarget?.focus({ preventScroll: true });
                };
                const onTransitionEnd = event => {
                    if (event.target === termsModal && event.propertyName === 'opacity') finishClose();
                };
                termsModal.addEventListener('transitionend', onTransitionEnd);
                const modalStyle = window.getComputedStyle(termsModal);
                const durationValues = modalStyle.transitionDuration.split(',').map(value => value.trim());
                const delayValues = modalStyle.transitionDelay.split(',').map(value => value.trim());
                const toMilliseconds = value => {
                    const amount = Number.parseFloat(value) || 0;
                    return value.endsWith('ms') ? amount : amount * 1000;
                };
                const opacityIndex = modalStyle.transitionProperty.split(',').map(value => value.trim()).indexOf('opacity');
                const index = opacityIndex < 0 ? 0 : opacityIndex;
                const wait = toMilliseconds(durationValues[index % durationValues.length] || '0s')
                    + toMilliseconds(delayValues[index % delayValues.length] || '0s');
                termsCloseTimer = window.setTimeout(finishClose, Math.max(40, wait + 80));
            };

            closeTermsBtn.addEventListener('click', closeTerms);

            termsModal.addEventListener('click', (e) => {
                if (e.target === termsModal) {
                    closeTerms();
                }
            });

            termsModal.addEventListener('keydown', event => {
                if (event.key !== 'Tab') return;
                const focusable = Array.from(termsModal.querySelectorAll(
                    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                )).filter(element => element.getClientRects().length > 0);
                if (!focusable.length) {
                    event.preventDefault();
                    termsModal.focus({ preventScroll: true });
                    return;
                }
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && (document.activeElement === first || !termsModal.contains(document.activeElement))) {
                    event.preventDefault();
                    last.focus({ preventScroll: true });
                } else if (!event.shiftKey && (document.activeElement === last || !termsModal.contains(document.activeElement))) {
                    event.preventDefault();
                    first.focus({ preventScroll: true });
                }
            });
           
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !termsModal.classList.contains('hidden')) {
                    closeTerms();
                }
            });
        }
    });

;

(() => {
    'use strict';

    /* =====================================================================
       CATÁLOGO
       Para añadir una canción, copia un objeto de este arreglo, cambia sus
       datos y colócalo donde quieras que aparezca.
       · type, phrase y concept aceptan un texto o un objeto por idioma
         ({ en, es, fr, pt }).
       · concept y details sólo se muestran cuando tienen contenido.
       · Los enlaces que no existan no se muestran.
       ===================================================================== */
    const TRACKS = [
        {
            title: 'Serune',
            artist: 'Santilavadenz',
            theme: 'serune',
            type: { en: 'Single', es: 'Sencillo', fr: 'Single', pt: 'Single' },
            date: { en: '12/18/2026', es: '18/12/2026', fr: '18/12/2026', pt: '18/12/2026' },
            art: 'optimized-images/serune-886.jpg',
            artWebp: 'optimized-images/serune-886.webp',
            src: 'SERUNE - 24 BITS - 192 KHZ.wav',
            phrase: null,
            concept: null,
            details: [],
            links: {
                youtube: 'https://youtu.be/TtarTIhqKT4?si=YSVqFtwXk968z5bK',
                apple: 'https://music.apple.com/ar/album/serune-single/6840143865',
                spotify: 'https://open.spotify.com/intl-es/track/4cA7xAqlLKxv6xfNcEBVPq?si=71ede115a61c4c1e'
            }
        },
        {
            title: 'Velune',
            artist: 'Santilavadenz',
            theme: 'velune',
            type: { en: 'Single', es: 'Sencillo', fr: 'Single', pt: 'Single' },
            date: { en: '08/31/2026', es: '31/08/2026', fr: '31/08/2026', pt: '31/08/2026' },
            art: 'optimized-images/velune-1200.jpg',
            artWebp: 'optimized-images/velune-1200.webp',
            src: 'Velune.mp3.mp3',
            phrase: {
                en: '"In the end, only the moments that made it all worthwhile remain."',
                es: '"Al final, solo permanecen los momentos que hicieron que todo valiera la pena."',
                fr: '"Au final, seuls restent les moments qui ont fait que tout en valait la peine."',
                pt: '"No fim, permanecem apenas os momentos que fizeram tudo valer a pena."'
            },
            concept: null,
            details: [],
            links: {
                spotify: 'https://open.spotify.com/track/02ESUx6eYJxWGhrsBeFg6x?si=5pe5_TY1Sbeh9AayxVMswg&utm_source=copy-link',
                apple: 'https://music.apple.com/ar/album/velune-single/6799330412',
                youtube: 'https://youtu.be/kOSZIr6Q3s4?si=3y5bYaQCqxGrkZ66'
            }
        },
        {
            title: 'Noir',
            artist: 'anoufie',
            theme: 'noir',
            type: { en: 'Single', es: 'Sencillo', fr: 'Single', pt: 'Single' },
            date: { en: '10/16/2026', es: '16/10/2026', fr: '16/10/2026', pt: '16/10/2026' },
            art: 'optimized-images/noir-1200.jpg',
            artWebp: 'optimized-images/noir-1200.webp',
            src: 'NOIR - 24 BITS - 192 KHZ.wav',
            phrase: {
                en: '“A quiet piano reading, with every sound left in place.”',
                es: '“Una lectura íntima al piano, con cada sonido en su lugar.”',
                fr: '« Une interprétation intime au piano, où chaque son trouve sa place. »',
                pt: '“Uma interpretação íntima ao piano, com cada som em seu lugar.”'
            },
            concept: null,
            details: [],
            links: {
                spotify: 'https://open.spotify.com/track/1eTzjjAwd0fFj6xubePxAZ',
                apple: 'https://music.apple.com/ar/album/noir-single/6820476868?i=6820477110',
                youtube: 'https://youtu.be/dI47xfvmGKg?si=jk3982DBaFudKR2F'
            }
        }
    ];

    const ICON = {
        apple: 'M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z',
        spotify: 'M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.899 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.019zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141 3.9-1.2 9.3-.54 13.02 1.74.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z',
        youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
        play: 'M8 5v14l11-7z',
        pause: 'M6 4h4v16H6zM14 4h4v16h-4z'
    };

    const BRAND = { spotify: 'Spotify', apple: 'Apple Music', youtube: 'YouTube' };

    const STR = {
        en: { latest: 'Latest Releases', back: 'Back', tracks: 'Tracks', concept: 'Concept', listen: 'Listen on', prev: 'Previous track', next: 'Next track', play: 'Play', pause: 'Pause', seek: 'Seek', volume: 'Volume', close: 'Back to Store', unavailable: 'Audio unavailable' },
        es: { latest: 'Últimos lanzamientos', back: 'Volver', tracks: 'Canciones', concept: 'Concepto', listen: 'Escuchar en', prev: 'Canción anterior', next: 'Siguiente canción', play: 'Reproducir', pause: 'Pausar', seek: 'Posición', volume: 'Volumen', close: 'Volver a la tienda', unavailable: 'Audio no disponible' },
        pt: { latest: 'Lançamentos recentes', back: 'Voltar', tracks: 'Faixas', concept: 'Conceito', listen: 'Ouvir em', prev: 'Faixa anterior', next: 'Próxima faixa', play: 'Reproduzir', pause: 'Pausar', seek: 'Posição', volume: 'Volume', close: 'Voltar à loja', unavailable: 'Áudio indisponível' },
        fr: { latest: 'Dernières sorties', back: 'Retour', tracks: 'Titres', concept: 'Concept', listen: 'Écouter sur', prev: 'Titre précédent', next: 'Titre suivant', play: 'Lecture', pause: 'Pause', seek: 'Position', volume: 'Volume', close: 'Retour à la boutique', unavailable: 'Audio indisponible' }
    };

    /* ---------- Referencias ---------- */
    const $ = (id) => document.getElementById(id);
    const view = $('np-view');
    let audio = $('np-audio');
    const mainAudio = $('audio-player');
    const openBtn = $('open-player');
    const heroTrigger = document.querySelector('.hero-listen-trigger');
    const navMusicTrigger = document.querySelector('.nav-music-trigger');
    const mobileMusicTrigger = document.querySelector('.mobile-music-trigger');
    if (!view || !audio || !openBtn) return;

    const el = {
        close: $('np-close'), art: $('np-art'), artImg: $('np-art-img'), artWebp: $('np-art-webp'),
        type: $('np-type'), date: $('np-date'), title: $('np-title'), artist: $('np-artist'),
        concept: $('np-concept'), conceptText: $('np-concept-text'), details: $('np-details'),
        play: $('np-play'), playIcon: $('np-play-icon'), prev: $('np-prev'), next: $('np-next'),
        seek: $('np-seek'), seekFill: $('np-seek-fill'), seekThumb: $('np-seek-thumb'),
        vol: $('np-volume'), volFill: $('np-volume-fill'), volThumb: $('np-volume-thumb'),
        cur: $('np-current'), dur: $('np-duration'), status: $('np-status'),
        tracks: $('np-tracks'), links: $('np-links')
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0;
    let isOpen = false;
    let busy = false;
    let cancelViewFade = () => {};
    let hasOpenedOnce = false;
    let playRequestPending = false;
    let audioPlayIntent = 0;
    let progressRowIndex = -1;
    let progressRowDuration = '';
    let artworkSwap;
    const preparedArtwork = new Map();
    const trackMedia = new Map([[0, audio]]);
    const preparedAudioUrls = new Map();
    const needsIOSPreload = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let preparationStarted = false;

    // Mobile browsers may ignore media preload, especially on iOS. Decode
    // the original files ahead of time and keep a native fallback for cold
    // tracks, unsupported browsers and data-saving connections.
    const mobilePlayer = window.matchMedia('(max-width: 767px)');
    const mobileBuffers = new Map();
    let mobileContext = null;
    let resumeMobileOnReturn = false;
    let mobilePlaybackWanted = false;
    let mobileContextWasInterrupted = false;
    // A browser may pause native media or interrupt Web Audio before it
    // delivers visibilitychange. Keep user intent independently of that
    // transient state, and invalidate any recovery when the user acts.
    function suspendMobilePlayback(remember) {
        if (!mobilePlayer.matches) return;
        const active = !audio.paused || playRequestPending || mobilePlaybackWanted;
        if (remember && active && mobileContext) mobileContextWasInterrupted = true;
        if (remember && active && isOpen) resumeMobileOnReturn = true;
        if (!remember) {
            resumeMobileOnReturn = false;
            mobilePlaybackWanted = false;
        }
        if (!active) return;
        ++audioPlayIntent;
        playRequestPending = false;
        // Fade a buffered source briefly when the device is still running.
        audio.pause(true);
        updatePlayUi();
    }

    function recoverMobilePlayback() {
        if (!mobilePlayer.matches || document.hidden || !isOpen || !resumeMobileOnReturn) return;
        // A running context can still have a silent or frozen output device
        // after unlock. Use the original native media source for this track.
        audio.__santilavaUseNativeAfterInterruption?.();
        resumeMobileOnReturn = false;
        playAudio();
    }

    function onMobileContextStateChange() {
        if (!mobilePlayer.matches || !mobileContext) return;
        if (mobileContext.state === 'running') {
            recoverMobilePlayback();
        } else if (audio.__santilavaIsBuffered?.() && !audio.paused) {
            suspendMobilePlayback(true);
            if (!document.hidden) recoverMobilePlayback();
        }
    }

    function getMobileContext() {
        if (!mobilePlayer.matches) return null;
        if (!mobileContext) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return null;
            try {
                mobileContext = new AudioContextClass({ latencyHint: 'interactive' });
                mobileContext.addEventListener('statechange', onMobileContextStateChange);
            } catch { return null; }
        }
        return mobileContext;
    }

    // Keep the HTML audio element as the identity used by the existing
    // single-playback manager and UI. Only on mobile, use a decoded buffer
    // when available. Unprepared tracks retain native streaming playback.
    function installMobileTransport(media, trackIndex) {
        if (!mobilePlayer.matches || media.__santilavaMobileTransport) return;
        const proto = HTMLMediaElement.prototype;
        const descriptors = Object.fromEntries(['paused', 'ended', 'duration', 'currentTime']
            .map(key => [key, Object.getOwnPropertyDescriptor(proto, key)]));
        if (Object.values(descriptors).some(d => !d?.get) || !descriptors.currentTime.set) return;
        const nativePlay = media.play.bind(media);
        const nativePause = media.pause.bind(media);
        let buffered = false, paused = true, ended = false, offset = 0, started = 0;
        let source = null, gain = null, ticker = 0, intent = 0;
        const emit = name => media.dispatchEvent(new Event(name));
        const clock = () => buffered && !paused && mobileContext
            ? Math.min(mobileBuffers.get(trackIndex).duration, offset + mobileContext.currentTime - started)
            : offset;
        let nativeAfterInterruption = false;
        const stopNode = (fade = false) => {
            if (ticker) { window.clearInterval(ticker); ticker = 0; }
            if (fade && source && gain && mobileContext?.state === 'running') {
                const oldSource = source, oldGain = gain;
                source = null;
                gain = null;
                try {
                    const now = mobileContext.currentTime;
                    oldGain.gain.cancelScheduledValues(now);
                    oldGain.gain.setValueAtTime(oldGain.gain.value, now);
                    oldGain.gain.linearRampToValueAtTime(0, now + 0.012);
                    oldSource.onended = () => { oldSource.disconnect(); oldGain.disconnect(); };
                    oldSource.stop(now + 0.013);
                    return;
                } catch {
                    try { oldSource.stop(); } catch {}
                    oldSource.disconnect();
                    oldGain.disconnect();
                    return;
                }
            }
            if (source) {
                source.onended = null;
                try { source.stop(); } catch {}
                source.disconnect();
                source = null;
            }
            if (gain) { gain.disconnect(); gain = null; }
        };
        const startNode = () => {
            const context = mobileContext;
            const buffer = mobileBuffers.get(trackIndex);
            if (!context || !buffer) throw new Error('Audio buffer unavailable');
            stopNode();
            if (offset >= buffer.duration) offset = 0;
            const node = context.createBufferSource();
            node.buffer = buffer;
            gain = context.createGain();
            gain.gain.value = media.muted ? 0 : media.volume;
            node.connect(gain);
            gain.connect(context.destination);
            source = node;
            started = context.currentTime;
            node.onended = () => {
                if (source !== node || paused) return;
                offset = buffer.duration;
                paused = true;
                ended = true;
                stopNode();
                emit('timeupdate');
                emit('ended');
            };
            node.start(0, offset);
            ticker = window.setInterval(() => emit('timeupdate'), 180);
        };
        const props = {
            paused: { configurable: true, get: () => buffered ? paused : descriptors.paused.get.call(media) },
            ended: { configurable: true, get: () => buffered ? ended : descriptors.ended.get.call(media) },
            duration: { configurable: true, get: () => buffered ? mobileBuffers.get(trackIndex).duration : descriptors.duration.get.call(media) },
            currentTime: {
                configurable: true,
                get: () => buffered ? clock() : descriptors.currentTime.get.call(media),
                set: value => {
                    if (!buffered) { descriptors.currentTime.set.call(media, value); return; }
                    offset = Math.max(0, Math.min(Number(value) || 0, mobileBuffers.get(trackIndex).duration));
                    ended = false;
                    if (!paused && source) startNode();
                    emit('timeupdate');
                }
            },
            play: { configurable: true, value: () => {
                if (nativeAfterInterruption || (mobileContextWasInterrupted && mobileContext?.state !== 'running')) {
                    media.__santilavaUseNativeAfterInterruption?.();
                    nativeAfterInterruption = true;
                    return nativePlay();
                }
                const context = buffered ? mobileContext : getMobileContext();
                const buffer = mobileBuffers.get(trackIndex);
                // Resume on the original user gesture even if decoding has
                // not finished yet, so later switches can start immediately.
                const resume = context && context.state !== 'running' && context.state !== 'closed'
                    ? context.resume() : null;
                if (resume) void resume.catch(() => {});
                if (context?.state === 'closed' && buffered) {
                    stopNode();
                    buffered = false;
                    try { descriptors.currentTime.set.call(media, offset); } catch {}
                }
                if (!context || context.state === 'closed' || !buffer || (!mobilePlayer.matches && !buffered)) return nativePlay();
                if (buffered && !paused) return Promise.resolve();
                if (!buffered) {
                    nativePause();
                    buffered = true;
                    offset = 0;
                    emit('loadedmetadata');
                }
                if (ended) offset = 0;
                ended = false;
                paused = false;
                const request = ++intent;
                const begin = () => {
                    if (request !== intent || paused) throw new DOMException('Playback cancelled', 'AbortError');
                    if (context.state !== 'running') throw new Error('Audio context interrupted');
                    startNode();
                    emit('play');
                    emit('playing');
                };
                if (context.state === 'running') {
                    try { begin(); return Promise.resolve(); }
                    catch (error) { paused = true; stopNode(); return Promise.reject(error); }
                }
                // Safari may leave resume() pending after an interruption.
                // Bound only this recovery path so a new tap can always retry.
                let timeout;
                const deadline = new Promise((_, reject) => {
                    timeout = window.setTimeout(() => reject(new Error('Audio resume pending')), 1800);
                });
                return Promise.race([resume || Promise.reject(new Error('Audio unavailable')), deadline])
                    .then(begin).catch(error => {
                        if (request === intent) { paused = true; stopNode(); emit('pause'); }
                        throw error;
                    }).finally(() => window.clearTimeout(timeout));
            } },
            pause: { configurable: true, value: (interruption = false) => {
                if (!interruption && media === audio && mobilePlayer.matches) mobilePlaybackWanted = false;
                if (!buffered) { nativePause(); return; }
                if (paused) return;
                offset = clock();
                paused = true;
                ++intent;
                stopNode(interruption);
                emit('pause');
            } }
        };
        try {
            Object.defineProperties(media, props);
            media.__santilavaMobileTransport = true;
            media.__santilavaIsBuffered = () => buffered;
            media.__santilavaUseNativeAfterInterruption = () => {
                if (!buffered) return;
                const position = clock();
                stopNode();
                buffered = false;
                nativeAfterInterruption = true;
                paused = true;
                ended = false;
                offset = position;
                // Setting currentTime before metadata is available is supported
                // by many browsers; retry on metadata if the browser rejects it.
                try { descriptors.currentTime.set.call(media, position); }
                catch {
                    media.addEventListener('loadedmetadata', () => {
                        try { descriptors.currentTime.set.call(media, position); } catch {}
                    }, { once: true });
                }
            };
            media.addEventListener('volumechange', () => {
                if (gain) gain.gain.value = media.muted ? 0 : media.volume;
            });
        } catch { /* Native playback remains available. */ }
    }

    function prepareMobileAudio() {
        const context = getMobileContext();
        if (!context || typeof fetch !== 'function') return;
        const order = Array.from({ length: TRACKS.length }, (_, n) => (index + n) % TRACKS.length);
        let cursor = 0;
        const worker = async () => {
            while (cursor < order.length) {
                const i = order[cursor++];
                try {
                    const response = await fetch(TRACKS[i].src, { cache: 'default', priority: 'low' });
                    if (!response.ok) throw new Error('Audio download failed');
                    const bytes = await response.arrayBuffer();
                    const buffer = await context.decodeAudioData(bytes);
                    if (buffer.duration > 0) mobileBuffers.set(i, buffer);
                } catch { /* The original native media source remains the fallback. */ }
            }
        };
        void worker();
        void worker();
    }

    // Decode cover art ahead of a switch. Never leave the previous cover
    // behind while a new image is being decoded.
    function prepareArtwork(trackIndex) {
        const track = TRACKS[trackIndex];
        const url = track.artWebp || track.art;
        if (preparedArtwork.has(url)) return preparedArtwork.get(url).ready;
        const image = new Image();
        image.decoding = 'async';
        image.fetchPriority = trackIndex === index ? 'auto' : 'low';
        const entry = { image, decoded: false, ready: null };
        preparedArtwork.set(url, entry);
        entry.ready = new Promise(resolve => {
            image.onload = () => resolve(true);
            image.onerror = () => resolve(false);
            image.src = url;
        }).then(async loaded => {
            if (!loaded) return false;
            if (image.decode) {
                try { await image.decode(); } catch { /* onload is the fallback */ }
            }
            entry.decoded = true;
            if ((TRACKS[index].artWebp || TRACKS[index].art) === url) {
                view.style.setProperty('--np-cover-bg', `url("${url}")`);
            }
            return true;
        });
        return entry.ready;
    }

    function syncArtworkBackground() {
        const track = TRACKS[index];
        const url = track.artWebp || track.art;
        if (preparedArtwork.get(url)?.decoded) {
            view.style.setProperty('--np-cover-bg', `url("${url}")`);
        } else {
            view.style.setProperty('--np-cover-bg', 'none');
            prepareArtwork(index);
        }
    }

    // Each track keeps its own media element. Switching never replaces the
    // source of a buffered decoder or starts a second download of that track.
    function prepareTrack(i) {
        if (trackMedia.has(i)) return trackMedia.get(i);
        const media = document.createElement('audio');
        media.hidden = true;
        media.preload = (mobilePlayer.matches || needsIOSPreload) ? 'none' : 'auto';
        media.setAttribute('playsinline', '');
        bindTrackMedia(media);
        installMobileTransport(media, i);
        view.append(media);
        trackMedia.set(i, media);
        media.src = TRACKS[i].src;
        return media;
    }

    function startTrackPreparation() {
        if (preparationStarted) return;
        const connection = navigator.connection;
        if (navigator.onLine === false || connection?.saveData || /(^|-)2g$|^3g$/.test(connection?.effectiveType || '')) return;
        preparationStarted = true;
        if (mobilePlayer.matches) {
            prepareMobileAudio();
            return;
        }
        if (needsIOSPreload && typeof fetch === 'function' && typeof URL.createObjectURL === 'function') {
            // iOS may ignore preload=auto. Cache the original bytes once so a
            // later user gesture can play locally without waiting for a download.
            const order = Array.from({ length: TRACKS.length }, (_, n) => (index + n) % TRACKS.length);
            let cursor = 0;
            const worker = async () => {
                while (cursor < order.length) {
                    const i = order[cursor++];
                    const media = prepareTrack(i);
                    try {
                        const response = await fetch(TRACKS[i].src, { cache: 'default' });
                        if (!response.ok) throw new Error('Audio preparation failed');
                        const blob = await response.blob();
                        if (!blob.size) throw new Error('Empty audio');
                        const url = URL.createObjectURL(blob);
                        preparedAudioUrls.set(i, url);
                        // Never replace a source while it is playing or has
                        // an outstanding user-initiated play request.
                        if (media !== audio && media.paused) {
                            media.src = url;
                            media.preload = 'auto';
                        }
                    } catch {
                        if (media !== audio && media.paused) media.preload = 'auto';
                    }
                }
            };
            void worker();
            void worker();
            return;
        }
        // Start with the current and next tracks; prepare the remaining track
        // once the next is usable, or after a bounded delay on browsers that
        // defer preload events (notably iOS).
        audio.preload = 'auto';
        const next = (index + 1) % TRACKS.length;
        const nextMedia = prepareTrack(next);
        let completed = false;
        const rest = () => {
            if (completed) return;
            completed = true;
            window.clearTimeout(timer);
            nextMedia.removeEventListener('canplay', rest);
            nextMedia.removeEventListener('error', rest);
            if (document.hidden) return;
            TRACKS.forEach((_, i) => prepareTrack(i));
        };
        const timer = window.setTimeout(rest, 1200);
        nextMedia.addEventListener('canplay', rest, { once: true });
        nextMedia.addEventListener('error', rest, { once: true });
        if (nextMedia.readyState >= 3) rest();
    }

    function prepareAfterPageReady() {
        if (mobilePlayer.matches) {
            // Do not wait for unrelated images or the page's load event.
            window.setTimeout(startTrackPreparation, 0);
            return;
        }
        const schedule = () => {
            if (document.hidden) return;
            if ('requestIdleCallback' in window) window.requestIdleCallback(startTrackPreparation, { timeout: 2000 });
            else window.setTimeout(startTrackPreparation, 0);
        };
        const afterLoad = () => {
            if (!document.documentElement.hasAttribute('data-santilava-reloading')) return schedule();
            const observer = new MutationObserver(() => {
                if (!document.documentElement.hasAttribute('data-santilava-reloading')) {
                    observer.disconnect();
                    schedule();
                }
            });
            observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-santilava-reloading'] });
        };
        if (document.readyState === 'complete') afterLoad();
        else window.addEventListener('load', afterLoad, { once: true });
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && document.readyState === 'complete' &&
                !document.documentElement.hasAttribute('data-santilava-reloading')) schedule();
        });
    }

    let playerReturnContext = { href: '#store-heading', panelButtonId: 'store-nav-sheet' };

    function resolvePlayerReturnContext(trigger) {
        if (trigger === heroTrigger || trigger?.closest?.('#hero')) {
            return { href: '#store-heading', panelButtonId: 'store-nav-sheet' };
        }
        if (trigger === openBtn || trigger === navMusicTrigger || trigger === mobileMusicTrigger || trigger?.closest?.('#musica')) {
            return { href: '#latest-releases', panelButtonId: null };
        }
        const sourceSection = trigger?.closest?.('section[id], header[id]');
        if (sourceSection?.id === 'musica') return { href: '#latest-releases', panelButtonId: null };
        if (sourceSection?.id) return { href: `#${sourceSection.id}`, panelButtonId: null };
        return { href: '#store-heading', panelButtonId: 'store-nav-sheet' };
    }

    /* ---------- Idioma y formato ---------- */
    const currentLang = () => {
        const code = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
        return STR[code] ? code : 'en';
    };
    const dict = () => STR[currentLang()];
    const tr = (value) => (value && typeof value === 'object')
        ? (value[currentLang()] || value.en || '')
        : (value || '');
    const fmt = (s) => (Number.isFinite(s) && s >= 0)
        ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
        : '0:00';

    /* ---------- Render ---------- */
    function renderStrings() {
        const d = dict();
        view.querySelectorAll('[data-np-i18n]').forEach((node) => {
            const value = d[node.getAttribute('data-np-i18n')];
            if (value) node.textContent = value;
        });
        el.close.setAttribute('aria-label', d.close);
        el.prev.setAttribute('aria-label', d.prev);
        el.next.setAttribute('aria-label', d.next);
        el.seek.setAttribute('aria-label', d.seek);
        el.vol.setAttribute('aria-label', d.volume);
        renderInfo();
        renderTracklist();
        renderLinks();
        updatePlayUi();
    }

    function renderInfo() {
        const t = TRACKS[index];
        el.type.textContent = tr(t.type);
        const date = tr(t.date);
        el.date.textContent = date;
        el.date.hidden = !date;
        view.querySelector('.np-sep').hidden = !date;
        view.dataset.trackTheme = t.theme || 'velune';
        el.title.textContent = t.title;
        el.artist.textContent = t.artist;
        syncArtworkBackground();
        el.artImg.alt = t.title;
        if (t.artWebp && el.artWebp.getAttribute('srcset') !== t.artWebp) el.artWebp.setAttribute('srcset', t.artWebp);
        else if (!t.artWebp) el.artWebp.removeAttribute('srcset');
        if (el.artImg.getAttribute('src') !== t.art) el.artImg.setAttribute('src', t.art);

        const concept = tr(t.concept);
        el.concept.hidden = !concept;
        el.conceptText.textContent = concept;

        const rows = (t.details || []).filter((row) => row && tr(row.value));
        el.details.textContent = '';
        el.details.hidden = rows.length === 0;
        rows.forEach((row) => {
            const dt = document.createElement('dt');
            dt.textContent = tr(row.label);
            const dd = document.createElement('dd');
            dd.textContent = tr(row.value);
            el.details.append(dt, dd);
        });
        syncTracklistSelection();
    }

    function renderTracklist() {
        progressRowIndex = -1;
        el.tracks.textContent = '';
        TRACKS.forEach((t, i) => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'np-row';
            btn.setAttribute('aria-current', i === index ? 'true' : 'false');

            const n = document.createElement('span');
            n.className = 'np-row-n';
            n.textContent = String(i + 1).padStart(2, '0');

            const img = document.createElement('img');
            img.className = 'np-row-art';
            img.alt = '';
            img.loading = 'lazy';
            img.decoding = 'async';
            img.fetchPriority = 'low';
            img.dataset.artworkSrc = t.artWebp || t.art;
            if (isOpen) img.src = img.dataset.artworkSrc;

            const text = document.createElement('span');
            text.className = 'np-row-text';
            const name = document.createElement('span');
            name.className = 'np-row-name';
            name.textContent = t.title;
            text.append(name);

            const dur = document.createElement('span');
            dur.className = 'np-row-dur';
            dur.textContent = i === index ? fmt(audio.duration) : '';

            btn.append(n, img, text, dur);
            btn.addEventListener('click', () => selectTrack(i, true));
            li.style.setProperty('--i', String(i));
            li.append(btn);
            el.tracks.append(li);
        });
    }

    function syncTracklistSelection() {
        progressRowIndex = -1;
        el.tracks.querySelectorAll('.np-row').forEach((row, i) => {
            row.setAttribute('aria-current', i === index ? 'true' : 'false');
            const duration = row.querySelector('.np-row-dur');
            if (duration) duration.textContent = i === index && Number.isFinite(audio.duration) ? fmt(audio.duration) : '';
        });
    }

    function renderLinks() {
        el.links.textContent = '';
        const links = TRACKS[index].links || {};
        ['spotify', 'apple', 'youtube'].forEach((key) => {
            if (!links[key]) return;
            const a = document.createElement('a');
            a.className = 'np-link';
            a.href = links[key];
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.dataset.platform = key;
            a.title = BRAND[key];
            a.setAttribute('aria-label', BRAND[key]);
            a.insertAdjacentHTML('beforeend',
                `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ICON[key]}"/></svg>`);
            el.links.append(a);
        });
    }

    /* ---------- Reproducción ---------- */
    function loadTrack(i) {
        const nextIndex = (i + TRACKS.length) % TRACKS.length;
        const changed = nextIndex !== index;
        index = nextIndex;
        audioPlayIntent++;
        playRequestPending = false;
        const previousMedia = audio;
        previousMedia.pause();
        const nextMedia = prepareTrack(index);
        if (previousMedia !== nextMedia) {
            previousMedia.removeAttribute('id');
            audio = nextMedia;
            audio.id = 'np-audio';
            audio.volume = previousMedia.volume;
            const preparedUrl = preparedAudioUrls.get(index);
            if (preparedUrl && audio.src !== preparedUrl) {
                audio.src = preparedUrl;
                audio.preload = 'auto';
            }
        }
        if (audio.currentTime > 0) audio.currentTime = 0;
        setProgress(0, 0);
        el.status.textContent = '';
        renderInfo();
        renderLinks();
        if (changed && el.artImg.animate) {
            if (artworkSwap) artworkSwap.cancel();
            artworkSwap = el.artImg.animate(
                [{ opacity: .55, filter: 'blur(3px)', transform: 'scale(.985)' }, { opacity: 1, filter: 'blur(0)', transform: 'scale(1)' }],
                { duration: 150, easing: 'cubic-bezier(.2,.8,.2,1)' }
            );
        }
    }

    function selectTrack(i, play) {
        if (i !== index) loadTrack(i);
        if (play) playAudio();
    }

    function playAudio() {
        if (mobilePlayer.matches) {
            resumeMobileOnReturn = false;
            mobilePlaybackWanted = true;
        }
        if (!audio.paused || playRequestPending) return;
        const intent = ++audioPlayIntent;
        playRequestPending = true;
        const requestedSrc = audio.src;
        const p = window.SantilavaPlayback.play(audio);
        if (p && typeof p.then === 'function') {
            p.then(() => {
                if (intent === audioPlayIntent) playRequestPending = false;
            }).catch(() => {
                if (intent !== audioPlayIntent) return;
                playRequestPending = false;
                if (mobilePlayer.matches) mobilePlaybackWanted = false;
                if (audio.src !== requestedSrc) return;
                view.classList.add('np-audio-blocked');
                updatePlayUi();
            });
        } else {
            playRequestPending = false;
        }
    }

    function togglePlay() {
        if (playRequestPending || !audio.paused) {
            if (mobilePlayer.matches) {
                resumeMobileOnReturn = false;
                mobilePlaybackWanted = false;
            }
            audioPlayIntent++;
            playRequestPending = false;
            audio.pause();
            updatePlayUi();
        } else playAudio();
    }

    function setProgress(cur, dur) {
        const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
        const percent = `${pct}%`;
        el.seekFill.style.width = percent;
        el.seekThumb.style.left = percent;
        const seekValue = String(Math.round(pct * 10));
        if (el.seek.value !== seekValue) el.seek.value = seekValue;
        const currentLabel = fmt(cur);
        const durationLabel = dur > 0 ? fmt(dur) : '0:00';
        if (el.cur.textContent !== currentLabel) el.cur.textContent = currentLabel;
        if (el.dur.textContent !== durationLabel) el.dur.textContent = durationLabel;
        const rowDuration = fmt(audio.duration);
        if (progressRowIndex !== index || progressRowDuration !== rowDuration) {
            const row = el.tracks.children[index]?.querySelector('.np-row-dur');
            if (row && row.textContent !== rowDuration) row.textContent = rowDuration;
            progressRowIndex = index;
            progressRowDuration = rowDuration;
        }
    }

    function setVolume(value) {
        const pct = Math.min(100, Math.max(0, value * 100));
        audio.volume = pct / 100;
        el.volFill.style.width = `${pct}%`;
        el.volThumb.style.left = `${pct}%`;
        el.vol.value = String(Math.round(pct));
    }

    function updatePlayUi() {
        const playing = !audio.paused && !audio.ended;
        // Keep the cover's subtle breathing frame stable while the whole player fades away.
        if (!view.classList.contains('is-closing')) view.classList.toggle('is-playing', playing);
        if (playing) view.classList.remove('np-audio-blocked');
        el.playIcon.setAttribute('d', playing ? ICON.pause : ICON.play);
        el.play.setAttribute('aria-label', playing ? dict().pause : dict().play);
        el.artImg.setAttribute('aria-label', playing ? dict().pause : dict().play);
    }

    el.play.addEventListener('click', togglePlay);

    el.prev.addEventListener('click', () => {
        if (TRACKS.length === 1) {
            audio.currentTime = 0;
            playAudio();
            return;
        }
        selectTrack(index - 1, true);
    });

    el.next.addEventListener('click', () => {
        if (TRACKS.length === 1) {
            audio.currentTime = 0;
            playAudio();
            return;
        }
        selectTrack(index + 1 < TRACKS.length ? index + 1 : 0, true);
    });

    el.seek.addEventListener('input', () => {
        if (!audio.duration) return;
        audio.currentTime = (el.seek.value / 1000) * audio.duration;
        setProgress(audio.currentTime, audio.duration);
    });

    el.vol.addEventListener('input', () => setVolume(el.vol.value / 100));

    function bindTrackMedia(media) {
        const on = (type, handler) => media.addEventListener(type, () => {
            if (media === audio) handler();
        });
        on('loadedmetadata', () => setProgress(audio.currentTime, audio.duration));
        on('timeupdate', () => setProgress(audio.currentTime, audio.duration));
        on('play', () => {
            if (audio.paused) return;
            playRequestPending = false;
            updatePlayUi();
        });
        on('pause', () => {
            if (!audio.paused) return;
            playRequestPending = false;
            updatePlayUi();
        });
        on('ended', () => {
            if (mobilePlayer.matches) mobilePlaybackWanted = false;
            if (index + 1 < TRACKS.length) selectTrack(index + 1, true);
            else updatePlayUi();
        });
        on('error', () => {
            playRequestPending = false;
            el.status.textContent = dict().unavailable;
            updatePlayUi();
        });
    }
    bindTrackMedia(audio);
    installMobileTransport(audio, 0);
    // Do not leave a suspended source playing behind another app. Platform
    // links keep their original destinations and require a fresh Play on return.
    if (mobilePlayer.matches) {
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) suspendMobilePlayback(true);
            else recoverMobilePlayback();
        });
        window.addEventListener('pagehide', () => suspendMobilePlayback(true));
        window.addEventListener('pageshow', recoverMobilePlayback);
        // Chromium may freeze and later resume a background tab. These
        // events are optional; visibilitychange/pageshow cover other engines.
        document.addEventListener('freeze', () => suspendMobilePlayback(true));
        document.addEventListener('resume', recoverMobilePlayback);
        el.links.addEventListener('click', event => {
            if (event.target instanceof Element && event.target.closest('a[data-platform]')) {
                suspendMobilePlayback(false);
            }
        }, true);
    }
    function onViewFade(callback, fallbackMs) {
        let finished = false;
        let timeoutId;
        const finish = () => {
            if (finished) return;
            finished = true;
            window.clearTimeout(timeoutId);
            view.removeEventListener('transitionend', onEnd);
            callback();
        };
        const onEnd = (event) => {
            if (event.target === view && event.propertyName === 'opacity') finish();
        };
        view.addEventListener('transitionend', onEnd);
        timeoutId = window.setTimeout(finish, fallbackMs);
        return () => {
            finished = true;
            window.clearTimeout(timeoutId);
            view.removeEventListener('transitionend', onEnd);
        };
    }

    /* ---------- Apertura y regreso sin deformar la portada ---------- */
    function openView(trigger) {
        if (isOpen) return;
        // A new click during the closing fade reverses it instead of being lost.
        cancelViewFade();
        busy = false;
        playerReturnContext = resolvePlayerReturnContext(trigger);
        const firstOpen = !hasOpenedOnce;
        const wasShownEarly = Boolean(window.__santilavaEarlyPlayerVisiblyOpen);
        hasOpenedOnce = true;
        busy = true;
        view.classList.toggle('is-hero-entry', trigger === heroTrigger || Boolean(trigger?.closest?.('#hero')));
        view.classList.toggle('is-first-open', firstOpen);
        if (index !== 0) loadTrack(0);
        playAudio();
        isOpen = true;
        el.tracks.querySelectorAll('img[data-artwork-src]').forEach(image => {
            if (!image.getAttribute('src')) image.src = image.dataset.artworkSrc;
        });
        if (mainAudio) mainAudio.pause();

        view.hidden = false;
        view.classList.remove('is-closing');
        const playerShell = view.querySelector('.np-shell');
        if (playerShell) playerShell.scrollTop = 0;
        view.setAttribute('aria-hidden', 'false');
        document.documentElement.classList.add('np-lock');
        syncArtworkBackground();
        window.requestAnimationFrame(() => {
            TRACKS.forEach((_, trackIndex) => {
                if (trackIndex !== index) prepareArtwork(trackIndex);
            });
        });
        if (wasShownEarly) {
            window.__santilavaEarlyPlayerVisiblyOpen = false;
            view.classList.remove('is-opening');
            view.classList.add('is-open');
            if (reduceMotion.matches) {
                view.classList.remove('is-first-open', 'is-hero-entry');
                busy = false;
                el.close.focus({ preventScroll: true });
                return;
            }
            cancelViewFade = onViewFade(() => {
                busy = false;
                view.classList.remove('is-first-open', 'is-hero-entry');
                el.close.focus({ preventScroll: true });
            }, view.classList.contains('is-hero-entry') ? 190 : (firstOpen ? 560 : 700));
            return;
        }

        view.classList.add('is-opening');
        if (reduceMotion.matches) {
            view.classList.remove('is-opening', 'is-first-open');
            view.classList.add('is-open');
            busy = false;
            el.close.focus({ preventScroll: true });
            return;
        }
        cancelViewFade = onViewFade(() => {
            busy = false;
            view.classList.remove('is-first-open', 'is-hero-entry');
            el.close.focus({ preventScroll: true });
        }, view.classList.contains('is-hero-entry') ? 190 : (firstOpen ? 560 : 700));
        requestAnimationFrame(() => requestAnimationFrame(() => {
            if (!isOpen) return;
            view.classList.remove('is-opening');
            view.classList.add('is-open');
        }));
    }

    function closeView() {
        if (mobilePlayer.matches) {
            resumeMobileOnReturn = false;
            mobilePlaybackWanted = false;
        }
        if (!isOpen) return;
        cancelViewFade();
        isOpen = false;
        busy = true;
        audioPlayIntent++;
        playRequestPending = false;

        const store = $('partituras');
        const finish = () => {
            view.classList.remove('is-open', 'is-opening', 'is-closing', 'is-playing', 'is-hero-entry');
            view.hidden = true;
            view.setAttribute('aria-hidden', 'true');
            document.documentElement.classList.remove('np-lock');
            busy = false;
        };

        cancelViewFade = onViewFade(finish, reduceMotion.matches ? 40 : 520);
        view.classList.remove('is-open', 'is-opening');
        view.classList.add('is-closing');
        audio.pause();

        document.documentElement.classList.remove('np-lock');
        if (store) {
            const destination = playerReturnContext?.href || '#store-heading';
            window.history.replaceState(null, '', destination);
            if (destination === '#store-heading') {
                window.dispatchEvent(new CustomEvent('santilava:navigate-to-store', { detail: { instant: true } }));
                const panelButton = playerReturnContext.panelButtonId
                    ? $(playerReturnContext.panelButtonId)
                    : null;
                if (panelButton && panelButton.getAttribute('aria-expanded') !== 'true') panelButton.click();
            } else {
                window.dispatchEvent(new CustomEvent('santilava:navigate-to-section', {
                    detail: { href: destination, instant: true }
                }));
            }
        }
    }

    function trapFocus(e) {
        const items = Array.from(view.querySelectorAll('button, a[href], input'))
            .filter((n) => n.offsetParent !== null && !n.disabled);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !view.contains(active))) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            first.focus();
        }
    }

    /* ---------- Eventos de apertura y cierre ---------- */
    openBtn.addEventListener('click', () => openView(openBtn));
    openBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openView(openBtn);
        }
    });
    const musicLaunchTriggers = [heroTrigger, navMusicTrigger, mobileMusicTrigger].filter(Boolean);
    musicLaunchTriggers.forEach(trigger => {
        // Warm the initial source on intent, without starting playback on touch.
        const warm = () => {
            if (!needsIOSPreload && index === 0 && audio.preload !== 'auto') audio.preload = 'auto';
        };
        trigger.addEventListener('pointerenter', event => {
            if (event.pointerType === 'mouse') warm();
        }, { passive: true });
        trigger.addEventListener('focus', warm, { once: true });
        trigger.addEventListener('pointerdown', warm, { passive: true });
        trigger.addEventListener('click', warm);
    });
    navMusicTrigger?.addEventListener('click', (e) => {
        e.preventDefault();
        openView(navMusicTrigger);
    });
    window.addEventListener('santilava:hero-player-request', event => {
        openView(event.detail?.trigger || heroTrigger);
    });
    window.addEventListener('santilava:open-player', () => openView(mobileMusicTrigger || heroTrigger));
    el.art.addEventListener('click', (e) => {
        if (e.target.closest('.np-art-arrow')) return;
        togglePlay();
    });
    el.art.addEventListener('keydown', (e) => {
        if (e.target !== el.artImg && e.target !== el.art) return;
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            togglePlay();
        }
    });
    el.close.addEventListener('click', closeView);
    view.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            e.preventDefault();
            closeView();
        } else if (e.key === 'Tab') {
            trapFocus(e);
        } else if (e.key === ' ' && !e.target.closest('button, a, input')) {
            e.preventDefault();
            togglePlay();
        }
    });

    /* ---------- Idioma de la página ---------- */
    new MutationObserver(() => renderStrings())
        .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    /* ---------- Arranque ---------- */
    if (!audio.getAttribute('src')) audio.src = TRACKS[0].src;
    prepareAfterPageReady();
    setVolume(0.8);

    // iOS ignora el volumen por software: en ese caso se oculta el control
    const probe = new Audio();
    probe.volume = 0.3;
    if (Math.abs(probe.volume - 0.3) > 0.01) view.classList.add('np-no-volume');

    renderStrings();

    window.__santilavaPlayerReady = true;
    const queuedHeroTrigger = window.__santilavaQueuedHeroTrigger;
    window.__santilavaQueuedHeroTrigger = null;
    if (queuedHeroTrigger) openView(queuedHeroTrigger);
})();

;

(() => {
    'use strict';

    const categoryButtons = Array.from(document.querySelectorAll('.store-category-nav [aria-controls]'));
    const panels = categoryButtons.map(button => document.getElementById(button.getAttribute('aria-controls'))).filter(Boolean);
    const storeSection = document.getElementById('partituras');
    const mobileStoreMode = window.matchMedia('(max-width: 767.98px)');

    const panelMotions = new WeakMap();
    let storeScrollAnchorOriginal = null;
    let mobileStoreReservedHeight = null;
    let mobileStoreHeaderTargetOffset = null;
    let mobileStoreCloseCleanup = null;
    let desiredPanel = panels.find(panel => !panel.hidden && panel.classList.contains('is-expanded')) || null;

    function prioritizeStoreImages(container, priority = 'high') {
        if (!container) return;
        container.querySelectorAll('img').forEach(image => {
            image.fetchPriority = priority;
            image.loading = 'eager';

            if (image.dataset.storeFadeBound) return;
            image.dataset.storeFadeBound = 'true';
            image.classList.add('store-image-fade');

            const revealDecodedImage = () => {
                if (!image.complete || !image.naturalWidth) return;
                const reveal = () => image.classList.add('store-image-ready');
                if (typeof image.decode === 'function') image.decode().then(reveal, reveal);
                else reveal();
            };
            image.addEventListener('load', revealDecodedImage, { once: true });
            image.addEventListener('error', () => image.classList.add('store-image-ready'), { once: true });
            if (!image.getAttribute('src') && image.dataset.storeSrc) image.src = image.dataset.storeSrc;
            revealDecodedImage();
        });
    }

    function prepareStorePanelImages(panel) {
        if (!panel) return;
        const carousel = panel.querySelector('[data-product-carousel]');
        const activeTheme = carousel?.dataset.activeTheme
            || carousel?.querySelector('.product-carousel-slide.is-current')?.dataset.songTheme
            || carousel?.querySelector('.product-carousel-slide:not([aria-hidden="true"])')?.dataset.songTheme;
        const slides = Array.from(panel.querySelectorAll('.product-carousel-slide'));
        slides.forEach(slide => {
            // Desktop stacks all cards vertically. Give the last artwork the
            // same priority as the first so it is ready before the scroll reaches it.
            const isCurrent = mobileStoreMode.matches
                ? slide.getAttribute('aria-hidden') !== 'true'
                : slide.dataset.songTheme === activeTheme || slide === slides[slides.length - 1];
            prioritizeStoreImages(slide, isCurrent ? 'high' : 'low');
        });
    }

    function suspendStoreScrollAnchoring() {
        if (storeScrollAnchorOriginal) return;
        const anchorStyles = [document.documentElement.style, document.body.style];
        storeScrollAnchorOriginal = anchorStyles.map(style => ({
            style,
            value: style.getPropertyValue('overflow-anchor'),
            priority: style.getPropertyPriority('overflow-anchor')
        }));
        anchorStyles.forEach(style => style.setProperty('overflow-anchor', 'none', 'important'));
    }

    function restoreStoreScrollAnchoring() {
        if (!storeScrollAnchorOriginal) return;
        storeScrollAnchorOriginal.forEach(({ style, value, priority }) => {
            if (value) style.setProperty('overflow-anchor', value, priority);
            else style.removeProperty('overflow-anchor');
        });
        storeScrollAnchorOriginal = null;
    }

    function anchorStoreHeaderAtCurrentPosition(previousSectionOffset) {
        const header = storeSection?.querySelector('.store-header');
        const content = storeSection?.querySelector('.store-content');
        if (!header || !content || !storeSection) return;
        if (mobileStoreMode.matches) {
            storeSection.classList.add('store-header-anchored');
            const sectionTop = storeSection.getBoundingClientRect().top;
            const currentHeaderOffset = header.getBoundingClientRect().top - sectionTop;
            const currentContentMargin = parseFloat(window.getComputedStyle(content).marginTop || '0') || 0;
            const correctedContentMargin = currentContentMargin + previousSectionOffset - currentHeaderOffset;
            storeSection.style.setProperty('--store-header-offset', `${correctedContentMargin}px`);
            return;
        }
        const naturalTop = parseFloat(window.getComputedStyle(storeSection).paddingTop || '0')
            + parseFloat(window.getComputedStyle(content).marginTop || '0')
            + parseFloat(window.getComputedStyle(header).marginTop || '0');
        storeSection.style.setProperty('--store-header-offset', `${previousSectionOffset - naturalTop}px`);
        storeSection.classList.add('store-header-anchored');
    }

    function restoreStoreHeaderPosition() {
        storeSection?.classList.remove('store-header-anchored');
        storeSection?.style.removeProperty('--store-header-offset');
    }

    function cancelPanelMotion(panel) {
        const motion = panelMotions.get(panel);
        if (!motion) return;
        panel.removeEventListener('transitionend', motion.finish);
        window.clearTimeout(motion.fallback);
        if (motion.frame) window.cancelAnimationFrame(motion.frame);
        panelMotions.delete(panel);
        if (motion.resolve) {
            const resolve = motion.resolve;
            motion.resolve = null;
            resolve(false);
        }
    }

    function getPanelMotionFallback(panel) {
        const style = window.getComputedStyle(panel);
        const properties = style.transitionProperty.split(',').map(value => value.trim());
        const durations = style.transitionDuration.split(',').map(value => value.trim());
        const delays = style.transitionDelay.split(',').map(value => value.trim());
        const toMilliseconds = value => value.endsWith('ms')
            ? parseFloat(value)
            : parseFloat(value) * 1000;
        const heightDuration = properties.reduce((maximum, property, index) => {
            if (property !== 'height' && property !== 'all') return maximum;
            const duration = toMilliseconds(durations[index % durations.length] || '0s');
            const delay = toMilliseconds(delays[index % delays.length] || '0s');
            return Math.max(maximum, duration + delay);
        }, 0);
        return Math.max(40, heightDuration + 80);
    }

    function finishPanelMotion(panel, shouldOpen) {
        const motion = { frame: 0, fallback: 0, finish: null, resolve: null, promise: null };
        motion.promise = new Promise(resolve => { motion.resolve = resolve; });
        motion.finish = event => {
            if (event && (event.target !== panel || event.propertyName !== 'height')) return;
            if (panelMotions.get(panel) !== motion) return;
            panel.removeEventListener('transitionend', motion.finish);
            window.clearTimeout(motion.fallback);
            if (motion.frame) window.cancelAnimationFrame(motion.frame);

            if (shouldOpen && panel.classList.contains('is-expanded')) {
                panel.style.height = 'auto';
                panel.style.removeProperty('max-height');
                panel.style.removeProperty('opacity');
                panel.classList.add('is-open');
                panel.classList.remove('is-entering', 'is-closing', 'is-section-switch', 'is-reversing');
            } else if (!shouldOpen && !panel.classList.contains('is-expanded')) {
                panel.hidden = true;
                panel.classList.remove('is-open', 'is-entering', 'is-closing', 'is-section-switch', 'is-reversing');
                panel.style.removeProperty('height');
                panel.style.removeProperty('max-height');
                panel.style.removeProperty('opacity');
            }

            panelMotions.delete(panel);
            if (motion.resolve) {
                const resolve = motion.resolve;
                motion.resolve = null;
                resolve(true);
            }
        };
        panelMotions.set(panel, motion);
        panel.addEventListener('transitionend', motion.finish);
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        motion.fallback = window.setTimeout(
            motion.finish,
            reducedMotion ? 40 : getPanelMotionFallback(panel)
        );
        return motion;
    }

    function preparePanelEntrance(panel) {
        panel.querySelectorAll('.reveal-on-scroll').forEach(element => {
            element.classList.add('is-visible');
        });
    }

    const panelExitPosition = new WeakMap();
    function positionPanelForExit(panel) {
        if (!storeSection || panelExitPosition.has(panel)) return;
        const panelRect = panel.getBoundingClientRect();
        // Each panel has a different layout parent (Sheet Music is inside the
        // stage; Audio and Video are direct Store children). Anchor an
        // outgoing panel to its own containing block so switching never snaps it.
        const containingBlock = panel.offsetParent || panel.parentElement || storeSection;
        const layoutRect = containingBlock.getBoundingClientRect();
        const scrollTop = containingBlock === document.documentElement
            ? document.documentElement.scrollTop
            : containingBlock.scrollTop;
        const scrollLeft = containingBlock === document.documentElement
            ? document.documentElement.scrollLeft
            : containingBlock.scrollLeft;
        panelExitPosition.set(panel, {
            position: panel.style.position,
            top: panel.style.top,
            left: panel.style.left,
            width: panel.style.width,
            zIndex: panel.style.zIndex
        });
        panel.style.position = 'absolute';
        panel.style.top = `${panelRect.top - layoutRect.top - containingBlock.clientTop + scrollTop}px`;
        panel.style.left = `${panelRect.left - layoutRect.left - containingBlock.clientLeft + scrollLeft}px`;
        panel.style.width = `${panelRect.width}px`;
        panel.style.zIndex = '1';
    }

    function restorePanelFlow(panel) {
        const previous = panelExitPosition.get(panel);
        if (!previous) return;
        Object.entries(previous).forEach(([property, value]) => {
            if (value) panel.style[property] = value;
            else panel.style.removeProperty(property.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`));
        });
        panelExitPosition.delete(panel);
    }

    function expandPanel(panel, isSectionSwitch = false) {
        if (!panel.hidden && panel.classList.contains('is-expanded') && panel.classList.contains('is-open')) {
            return Promise.resolve(true);
        }

        const reversingClose = !panel.hidden && panel.classList.contains('is-closing');
        const startingHeight = panel.hidden ? 0 : panel.getBoundingClientRect().height;
        const startingOpacity = panel.hidden ? '0' : window.getComputedStyle(panel).opacity;
        restorePanelFlow(panel);
        cancelPanelMotion(panel);
        panel.hidden = false;
        panel.classList.remove('is-expanded', 'is-open', 'is-entering', 'is-closing', 'is-section-switch', 'is-reversing');
        if (isSectionSwitch) panel.classList.add('is-section-switch');
        if (reversingClose) panel.classList.add('is-reversing');
        panel.style.removeProperty('max-height');
        panel.style.height = `${startingHeight}px`;
        panel.style.opacity = startingOpacity;
        preparePanelEntrance(panel);
        panel.getBoundingClientRect();
        panel.classList.add('is-expanded', 'is-entering');
        const motion = finishPanelMotion(panel, true);
        motion.frame = window.requestAnimationFrame(() => {
            if (panelMotions.get(panel) !== motion || !panel.classList.contains('is-expanded')) return;
            panel.style.height = `${panel.scrollHeight}px`;
            panel.style.opacity = '1';
        });
        return motion.promise;
    }

    function collapsePanel(panel, isSectionSwitch = false) {
        if (panel.hidden) return Promise.resolve(true);
        cancelPanelMotion(panel);
        panel.classList.toggle('is-section-switch', isSectionSwitch);
        const currentHeight = panel.getBoundingClientRect().height;
        const currentOpacity = window.getComputedStyle(panel).opacity;
        panel.style.removeProperty('max-height');
        panel.style.height = `${currentHeight}px`;
        panel.style.opacity = currentOpacity;
        panel.getBoundingClientRect();
        panel.classList.remove('is-open', 'is-entering');
        panel.classList.add('is-closing');
        panel.classList.remove('is-expanded');
        const motion = finishPanelMotion(panel, false);
        motion.frame = window.requestAnimationFrame(() => {
            if (panelMotions.get(panel) !== motion || panel.classList.contains('is-expanded')) return;
            panel.style.height = '0px';
            panel.style.opacity = '0';
        });
        return motion.promise;
    }

    function panelSectionName(panel) {
        if (panel?.id === 'store-panel-audio') return 'audio';
        if (panel?.id === 'videos') return 'video';
        return 'sheet';
    }

    function getPanelFlowSlot(panel) {
        const stage = panel?.closest('[data-store-panel-stage]');
        return stage && stage.parentElement === storeSection ? stage : panel;
    }

    function getVerticalMargins(element) {
        const style = window.getComputedStyle(element);
        return (parseFloat(style.marginTop) || 0) + (parseFloat(style.marginBottom) || 0);
    }

    function measurePanelFlowHeight(panel) {
        const slot = getPanelFlowSlot(panel);
        if (!panel || !slot) return 0;

        const wasHidden = panel.hidden;
        const originalStyle = panel.getAttribute('style');
        panel.hidden = false;
        panel.style.position = 'relative';
        panel.style.height = 'auto';
        panel.style.maxHeight = 'none';
        panel.style.opacity = '0';
        panel.style.visibility = 'hidden';
        panel.style.overflow = 'visible';
        panel.style.transition = 'none';
        // All categories share one grid cell. Measuring the grid would include
        // the outgoing panel and overestimate the incoming category's height.
        const height = panel.getBoundingClientRect().height;
        panel.hidden = wasHidden;
        if (originalStyle === null) panel.removeAttribute('style');
        else panel.setAttribute('style', originalStyle);
        return height + getVerticalMargins(slot);
    }

    function reserveMobileStoreOpenHeight() {
        // The open panel already supplies its own height. Reserving the tallest
        // category here leaves a large empty gap before My Story on small phones.
    }

    function prepareStorePanelSwitch(previousPanel, requestedPanel) {
        if (!storeSection || !previousPanel || !requestedPanel) return;

        const startHeight = storeSection.getBoundingClientRect().height;
        const previousSlot = getPanelFlowSlot(previousPanel);
        const previousContribution = previousSlot.getBoundingClientRect().height + getVerticalMargins(previousSlot);
        const nextContribution = measurePanelFlowHeight(requestedPanel);
        const targetHeight = Math.max(0, startHeight - previousContribution + nextContribution);

        storeSection.classList.add('store-panel-switching');
        storeSection.style.minHeight = `${startHeight}px`;
        void storeSection.offsetHeight;
        window.requestAnimationFrame(() => {
            if (storeSection.classList.contains('store-panel-switching')) {
                storeSection.style.minHeight = `${targetHeight}px`;
            }
        });
    }

    function restoreStorePanelSwitchLayout() {
        if (!storeSection) return;
        storeSection.classList.remove('store-panel-switching');
        if (mobileStoreMode.matches && mobileStoreReservedHeight !== null) {
            storeSection.style.minHeight = `${mobileStoreReservedHeight}px`;
            return;
        }
        storeSection.style.removeProperty('min-height');
    }

    function finishStoreClose() {
        if (desiredPanel) return;
        restoreStorePanelSwitchLayout();
        if (mobileStoreMode.matches && mobileStoreReservedHeight !== null && storeSection) {
            storeSection.classList.add('store-panels-closed');
            if (mobileStoreHeaderTargetOffset !== null) {
                anchorStoreHeaderAtCurrentPosition(mobileStoreHeaderTargetOffset);
            }
            storeSection.style.removeProperty('min-height');

            let fallback = 0;
            const clearCloseWait = () => {
                storeSection.removeEventListener('transitionend', onTransitionEnd);
                window.clearTimeout(fallback);
                if (mobileStoreCloseCleanup === clearCloseWait) mobileStoreCloseCleanup = null;
            };
            const finishCloseLayout = () => {
                clearCloseWait();
                if (desiredPanel) return;
                restoreStoreHeaderPosition();
                mobileStoreHeaderTargetOffset = null;
                mobileStoreReservedHeight = null;
                restoreStoreScrollAnchoring();
            };
            const onTransitionEnd = event => {
                if (event.target === storeSection && event.propertyName === 'min-height') finishCloseLayout();
            };
            storeSection.addEventListener('transitionend', onTransitionEnd);
            const transitionTimes = window.getComputedStyle(storeSection).transitionDuration.split(',').map(value => {
                const duration = parseFloat(value) || 0;
                return value.trim().endsWith('ms') ? duration : duration * 1000;
            });
            fallback = window.setTimeout(finishCloseLayout, Math.max(40, ...transitionTimes) + 80);
            mobileStoreCloseCleanup = clearCloseWait;
            return;
        }
        storeSection?.classList.add('store-panels-closed');
        restoreStoreHeaderPosition();
        restoreStoreScrollAnchoring();
    }

    if (desiredPanel) {
        prepareStorePanelImages(desiredPanel);
        desiredPanel.classList.add('is-open');
        preparePanelEntrance(desiredPanel);
    }
    if (storeSection) {
        storeSection.dataset.storeActive = panelSectionName(desiredPanel);
        storeSection.classList.toggle('store-video-panel-active', desiredPanel?.id === 'videos');
        storeSection.classList.toggle('store-panels-closed', !desiredPanel);
        if (desiredPanel && mobileStoreMode.matches) reserveMobileStoreOpenHeight();
    }
    categoryButtons.forEach(button => {
        button.setAttribute('aria-expanded', String(
            Boolean(desiredPanel && button.getAttribute('aria-controls') === desiredPanel.id)
        ));
        button.addEventListener('click', () => {
            const panel = document.getElementById(button.getAttribute('aria-controls'));
            if (!panel) return;

            const previousPanel = desiredPanel;
            const requestedPanel = previousPanel === panel ? null : panel;
            if (requestedPanel) prepareStorePanelImages(requestedPanel);
            if (requestedPanel && mobileStoreMode.matches && mobileStoreCloseCleanup) {
                mobileStoreCloseCleanup();
                storeSection.classList.remove('store-panels-closed');
                if (mobileStoreReservedHeight !== null) {
                    storeSection.style.minHeight = `${mobileStoreReservedHeight}px`;
                }
                if (mobileStoreHeaderTargetOffset !== null) {
                    anchorStoreHeaderAtCurrentPosition(mobileStoreHeaderTargetOffset);
                }
            }
            const isSectionSwitch = Boolean(previousPanel && requestedPanel && previousPanel !== requestedPanel);
            const shouldAnchorHeader = Boolean(requestedPanel && !previousPanel && !storeSection?.classList.contains('store-header-anchored'));
            const previousHeaderSectionOffset = shouldAnchorHeader
                ? storeSection.querySelector('.store-header').getBoundingClientRect().top - storeSection.getBoundingClientRect().top
                : null;
            if (isSectionSwitch) prepareStorePanelSwitch(previousPanel, requestedPanel);
            suspendStoreScrollAnchoring();
            desiredPanel = requestedPanel;
            categoryButtons.forEach(otherButton => {
                otherButton.setAttribute('aria-expanded', String(
                    Boolean(requestedPanel && otherButton.getAttribute('aria-controls') === requestedPanel.id)
                ));
            });

            if (storeSection) {
                storeSection.dataset.storeActive = panelSectionName(requestedPanel);
                storeSection.classList.toggle('store-video-panel-active', requestedPanel?.id === 'videos');
                if (requestedPanel) storeSection.classList.remove('store-panels-closed');
                if (shouldAnchorHeader) {
                    if (mobileStoreMode.matches) mobileStoreHeaderTargetOffset = previousHeaderSectionOffset;
                    anchorStoreHeaderAtCurrentPosition(previousHeaderSectionOffset);
                }
                if (requestedPanel && mobileStoreMode.matches) reserveMobileStoreOpenHeight();
            }
            // La entrada original del destino y la salida del panel previo
            // corren a la vez; en serie, el cambio duraba dos ciclos completos.
            const panelTransitions = [];
            panels.forEach(candidate => {
                if (candidate === requestedPanel) {
                    panelTransitions.push(expandPanel(candidate, isSectionSwitch));
                } else if (!candidate.hidden) {
                    if (requestedPanel) {
                        positionPanelForExit(candidate);
                        panelTransitions.push(collapsePanel(candidate, isSectionSwitch).then(() => {
                            restorePanelFlow(candidate);
                        }));
                    } else {
                        panelTransitions.push(collapsePanel(candidate, false));
                    }
                }
            });

            Promise.all(panelTransitions).then(() => {
                if (desiredPanel !== requestedPanel) return;
                if (requestedPanel) {
                    restoreStorePanelSwitchLayout();
                    restoreStoreScrollAnchoring();
                }
                else finishStoreClose();
            });
        });
    });

    const carousels = Array.from(document.querySelectorAll('[data-product-carousel]'));
    const mobileMode = window.matchMedia('(max-width: 767.98px)');

    carousels.forEach(carousel => {
        const track = carousel.querySelector('[data-carousel-track]');
        const slides = Array.from(track?.querySelectorAll('.product-carousel-slide') || []);
        const previous = carousel.querySelector('[data-carousel-prev]');
        const next = carousel.querySelector('[data-carousel-next]');
        const status = carousel.querySelector('.product-carousel-status');
        if (!track || !slides.length || !previous || !next || !status) return;

        let activeSlide = 0;
        const updateCarousel = () => {
            const mobile = mobileMode.matches;
            carousel.classList.toggle('is-mobile-carousel', mobile);
            if (mobile) track.style.transform = `translateX(-${activeSlide * 100}%)`;
            else track.style.removeProperty('transform');
            slides.forEach((slide, position) => {
                const isHidden = mobile && position !== activeSlide;
                slide.setAttribute('aria-hidden', String(isHidden));
                slide.inert = isHidden;
            });
            const activeTheme = slides[activeSlide]?.dataset.songTheme;
            if (activeTheme) carousel.dataset.activeTheme = activeTheme;
            else delete carousel.dataset.activeTheme;
            status.innerHTML = `${String(activeSlide + 1).padStart(2, '0')} <span>/</span> ${String(slides.length).padStart(2, '0')}`;
        };
        const move = direction => {
            if (!mobileMode.matches) return;
            activeSlide = (activeSlide + direction + slides.length) % slides.length;
            updateCarousel();
            prioritizeStoreImages(slides[activeSlide], 'high');
        };
        previous.addEventListener('click', () => move(-1));
        next.addEventListener('click', () => move(1));
        if (mobileMode.addEventListener) mobileMode.addEventListener('change', updateCarousel);
        else mobileMode.addListener(updateCarousel);

        let startX = 0;
        let startY = 0;
        carousel.addEventListener('pointerdown', event => {
            if (!mobileMode.matches || event.pointerType !== 'touch') return;
            startX = event.clientX;
            startY = event.clientY;
        }, { passive: true });
        carousel.addEventListener('pointerup', event => {
            if (!mobileMode.matches || event.pointerType !== 'touch') return;
            const dx = event.clientX - startX;
            const dy = event.clientY - startY;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) move(dx < 0 ? 1 : -1);
        }, { passive: true });
        updateCarousel();
    });
})();

;

(() => {
    const story = document.querySelector('#sobre-mi .story-copy');
    if (!story || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = Array.from(story.querySelectorAll('p')).filter(item => item.textContent.trim());
    if (!items.length || !('IntersectionObserver' in window)) return;

    story.classList.add('story-reveal-enabled');
    items.forEach((item, index) => {
        item.classList.add('story-scroll-reveal');
        item.style.setProperty('--story-reveal-delay', `${Math.min(index * 110, 440)}ms`);
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('story-scroll-revealed');
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.02 });

    items.forEach(item => observer.observe(item));
})();

;

(() => {
    const store = document.getElementById('partituras');
    const bridge = store?.querySelector('.store-story-bridge');
    if (!store || !bridge) return;
    const cards = [...store.querySelectorAll('.product-carousel-slide')];
    cards.forEach(card => {
        card.classList.add('store-story-card');
        // Sheet cards used ::before for the wash, hiding their moving contour.
        if (!card.matches('.sheet-carousel-slide')) return;
        const wash = document.createElement('span');
        wash.className = 'store-story-wash';
        wash.setAttribute('aria-hidden', 'true');
        card.insertBefore(wash, card.lastElementChild);
    });
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let target = 0;
    let frame = 0;
    let measureFrame = 0;
    let near = !('IntersectionObserver' in window);

    // Write only to the two wash layers instead of invalidating each card.
    const washes = [...store.querySelectorAll('.store-story-wash')];
    let lastPaintedProgress = null;
    const paintProgress = value => {
        const progress = value.toFixed(3);
        if (progress === lastPaintedProgress) return;
        lastPaintedProgress = progress;
        bridge.style.opacity = progress;
        washes.forEach(wash => { wash.style.opacity = progress; });
    };
    const animateProgress = () => {
        current += (target - current) * .12;
        if (Math.abs(target - current) < .002) current = target;
        paintProgress(current);
        frame = current === target ? 0 : requestAnimationFrame(animateProgress);
    };
    const measureProgress = () => {
        measureFrame = 0;
        if (!near) return;
        const bounds = store.getBoundingClientRect();
        const viewport = window.innerHeight || 1;
        const travel = Math.max(1, bounds.height - viewport);
        const sectionProgress = Math.max(0, Math.min(1, -bounds.top / travel));
        target = Math.max(0, Math.min(1, (sectionProgress - .55) / .45));
        if (reduceMotion.matches) {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
            current = target;
            paintProgress(current);
        } else if (!frame && current !== target) {
            frame = requestAnimationFrame(animateProgress);
        }
    };
    const scheduleMeasure = () => {
        if (near && !measureFrame) measureFrame = requestAnimationFrame(measureProgress);
    };
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            const entry = entries[entries.length - 1];
            near = entry.isIntersecting;
            if (near) {
                scheduleMeasure();
            } else {
                if (frame) cancelAnimationFrame(frame);
                if (measureFrame) cancelAnimationFrame(measureFrame);
                frame = measureFrame = 0;
                current = target = entry.boundingClientRect.bottom <= 0 ? 1 : 0;
                paintProgress(current);
            }
        }, { rootMargin: '800px 0px' }).observe(store);
    }
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', scheduleMeasure);
    else reduceMotion.addListener(scheduleMeasure);
    scheduleMeasure();
})();

;

(() => {
    const store = document.getElementById('partituras');
    if (!store) return;

    const edgeSelector = [
        '.store-category-nav > button',
        '.sheet-carousel-slide',
        '.store-product-track > .product-carousel-slide',
        '.video-product-track > .product-carousel-slide'
    ].join(', ');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const previousState = new WeakMap();
    const catchups = new Map();
    let syncFrame = 0;
    let catchupFrame = 0;
    let nearViewport = true;
    const localAnimations = new Map();
    let edgeClock = null;
    const constrained = navigator.connection?.saveData ||
        (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
        (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    const enableLocalEdges = () => {
        if (reduceMotion.matches || !Element.prototype.animate || !window.CSS?.registerProperty) return;
        edgeClock = store.getAnimations().find(animation => animation.animationName === 'storeContourOrbit');
        if (edgeClock) store.setAttribute('data-local-edge-motion', '');
    };
    const startLocalEdge = element => {
        if (!edgeClock || reduceMotion.matches) return;
        // On desktop rotate the light layer directly. Every layer shares the
        // clock's start time and can use compositor transforms.
        const target = desktopStore.matches && !element.matches('.store-category-nav > button')
            ? element.querySelector(':scope > .store-edge-track > .store-edge-light') || element
            : element;
        const existing = localAnimations.get(element);
        if (existing?.effect?.target === target) return;
        if (existing) stopLocalEdge(element);
        const frames = target === element
            ? [{ '--store-edge-angle': '0deg' }, { '--store-edge-angle': '360deg' }]
            : [
                { transform: 'translate(-50%, -50%) rotate(0deg)' },
                { transform: 'translate(-50%, -50%) rotate(360deg)' }
            ];
        const animation = target.animate(frames,
            { duration: 13500, iterations: Infinity, easing: constrained ? 'steps(405, end)' : 'linear' }
        );
        localAnimations.set(element, animation);
        if (edgeClock.startTime !== null && edgeClock.playState === 'running') {
            animation.startTime = edgeClock.startTime;
        } else {
            animation.pause();
            animation.currentTime = edgeClock.currentTime || 0;
            if (!store.hasAttribute('data-motion-dormant')) {
                const clock = edgeClock;
                clock.ready.then(() => {
                    if (edgeClock === clock && localAnimations.get(element) === animation
                        && !store.hasAttribute('data-motion-dormant') && clock.startTime !== null) {
                        animation.play();
                        animation.startTime = clock.startTime;
                    }
                }).catch(() => {});
            }
        }
    };
    const stopLocalEdge = element => {
        localAnimations.get(element)?.cancel();
        localAnimations.delete(element);
    };
    const followClock = () => {
        if (!edgeClock) return;
        if (!store.hasAttribute('data-motion-dormant') && edgeClock.startTime === null
            && edgeClock.playState === 'running') {
            // CSS animations can be pending for a frame after resuming.
            const clock = edgeClock;
            clock.ready.then(() => {
                if (edgeClock === clock && clock.startTime !== null) followClock();
            }).catch(() => {});
            return;
        }
        for (const animation of localAnimations.values()) {
            if (store.hasAttribute('data-motion-dormant')) {
                animation.pause();
                animation.currentTime = edgeClock.currentTime || 0;
            } else if (edgeClock.startTime !== null && edgeClock.playState === 'running') {
                animation.play();
                animation.startTime = edgeClock.startTime;
            }
        }
    };
    enableLocalEdges();
    // Keep the mask fixed and rotate its light layer. Fall back to the
    // original pseudo-element on engines without the required features.
    const supportsLayeredEdges = Boolean(edgeClock && window.ResizeObserver && window.CSS?.supports
        && CSS.supports('transform', 'rotate(1deg)')
        && (CSS.supports('mask-composite', 'exclude') || CSS.supports('-webkit-mask-composite', 'xor')));
    if (supportsLayeredEdges) {
        const edgeSizes = new ResizeObserver(entries => {
            for (const { target, contentRect } of entries) {
                const width = target.offsetWidth || contentRect.width;
                const height = target.offsetHeight || contentRect.height;
                if (width && height) {
                    target.querySelector(':scope > .store-edge-track > .store-edge-light')
                        ?.style.setProperty('--store-edge-diagonal', `${Math.ceil(Math.hypot(width, height)) + 2}px`);
                }
            }
        });
        store.querySelectorAll(edgeSelector).forEach(element => {
            const track = document.createElement('span');
            track.className = 'store-edge-track';
            track.setAttribute('aria-hidden', 'true');
            const light = document.createElement('span');
            light.className = 'store-edge-light';
            track.appendChild(light);
            // Preserve selectors that depend on the final content child.
            if (element.matches('.store-category-nav > button')) element.appendChild(track);
            else element.insertBefore(track, element.lastElementChild);
            element.classList.add('store-edge-layered');
            edgeSizes.observe(element);
        });
    }
    new MutationObserver(followClock).observe(store, { attributes: true, attributeFilter: ['data-motion-dormant'] });

    const normalizeAngle = angle => ((angle % 360) + 360) % 360;
    const readAngle = element => {
        const value = window.getComputedStyle(element).getPropertyValue('--store-edge-angle');
        const angle = parseFloat(value);
        return Number.isFinite(angle) ? normalizeAngle(angle) : 0;
    };
    const writeAngle = (element, angle) => {
        element.style.setProperty('--store-edge-angle', `${normalizeAngle(angle).toFixed(3)}deg`);
    };
    const desktopStore = window.matchMedia('(min-width: 768px)');
    const isSelected = element => {
        if (element.matches('.store-category-nav > button')) {
            return element.getAttribute('aria-expanded') === 'true';
        }
        // Desktop displays all products together; none is the selected slide.
        if (desktopStore.matches) return false;
        const panel = element.closest('.store-accordion-panel');
        return Boolean(panel && panel.classList.contains('is-expanded') && element.getAttribute('aria-hidden') !== 'true');
    };
    const pauseEdge = element => {
        const angle = localAnimations.has(element) || catchups.has(element) || !edgeClock
            ? readAngle(element) : readAngle(store);
        catchups.delete(element);
        stopLocalEdge(element);
        writeAngle(element, angle);
        element.classList.add('store-edge-paused');
    };
    const runCatchups = now => {
        catchupFrame = 0;
        if (!catchups.size) return;
        // Read the shared animated angle once, before writing any element styles.
        const liveTarget = readAngle(store);
        for (const [element, motion] of catchups) {
            const progress = Math.min(1, (now - motion.startedAt) / motion.duration);
            if (progress >= 1 || !nearViewport) {
                element.style.removeProperty('--store-edge-angle');
                startLocalEdge(element);
                catchups.delete(element);
                continue;
            }
            const eased = progress * progress * (3 - 2 * progress);
            writeAngle(element, liveTarget - motion.difference * (1 - eased));
        }
        if (catchups.size) catchupFrame = requestAnimationFrame(runCatchups);
    };
    const resumeEdge = element => {
        catchups.delete(element);
        const startAngle = readAngle(element);
        const targetAngle = readAngle(store);
        const difference = ((targetAngle - startAngle + 540) % 360) - 180;
        element.classList.remove('store-edge-paused');
        if (reduceMotion.matches || !nearViewport || Math.abs(difference) < .35) {
            element.style.removeProperty('--store-edge-angle');
            startLocalEdge(element);
            return;
        }
        catchups.set(element, {
            difference,
            duration: Math.max(1200, Math.abs(difference) * 60),
            startedAt: performance.now()
        });
        if (!catchupFrame) catchupFrame = requestAnimationFrame(runCatchups);
    };

    const syncEdges = () => {
        syncFrame = 0;
        const resumedDesktopCategories = [];
        store.querySelectorAll(edgeSelector).forEach(element => {
            const wasStatic = element.classList.contains('store-edge-static');
            const staticMobileProduct = constrained && !desktopStore.matches &&
                !element.matches('.store-category-nav > button');
            element.classList.toggle('store-edge-static', staticMobileProduct);
            if (staticMobileProduct) {
                catchups.delete(element);
                stopLocalEdge(element);
                element.style.setProperty('--store-edge-angle', '0deg');
                element.classList.remove('store-edge-paused');
                previousState.set(element, false);
                return;
            }
            if (wasStatic && !staticMobileProduct) {
                element.style.removeProperty('--store-edge-angle');
            }
            if (desktopStore.matches && element.matches('.store-category-nav > button')) {
                const selected = isSelected(element);
                if (previousState.get(element) && !selected) resumedDesktopCategories.push(element);
                catchups.delete(element);
                stopLocalEdge(element);
                element.style.removeProperty('--store-edge-angle');
                element.classList.toggle('store-edge-paused', selected);
                previousState.set(element, selected);
                return;
            }
            // Desktop product contours keep their compositor animation.
            // Category contours use the same pause/resume and catch-up as mobile.
            if (desktopStore.matches && !element.matches('.store-category-nav > button')) {
                catchups.delete(element);
                element.style.removeProperty('--store-edge-angle');
                element.classList.remove('store-edge-paused');
                startLocalEdge(element);
                previousState.set(element, false);
                return;
            }
            const selected = isSelected(element);
            const wasSelected = previousState.get(element);
            const isFirstCheck = !previousState.has(element);
            if (selected && (isFirstCheck || !wasSelected)) {
                pauseEdge(element);
            } else if (!selected && !isFirstCheck && wasSelected) {
                resumeEdge(element);
            } else if (!selected && (isFirstCheck || (!localAnimations.has(element) && !catchups.has(element)))) {
                element.classList.remove('store-edge-paused');
                startLocalEdge(element);
            }
            previousState.set(element, selected);
        });
        if (resumedDesktopCategories.length && !reduceMotion.matches && !store.hasAttribute('data-motion-dormant')) {
            const categories = [...store.querySelectorAll('.store-category-nav > button')];
            const lightAnimation = button => {
                const light = button.querySelector(':scope > .store-edge-track > .store-edge-light');
                return button.getAnimations({ subtree: true }).find(animation =>
                    animation.animationName === 'storeCategoryPerimeterLight'
                    || animation.animationName === 'storeDesktopCategoryLight'
                    || animation.animationName === 'storeContourOrbit');
            };
            const reference = categories.filter(button => !isSelected(button) && !resumedDesktopCategories.includes(button))
                .map(lightAnimation).find(animation => animation?.playState === 'running' && animation.startTime !== null);
            if (reference) {
                for (const button of resumedDesktopCategories) {
                    const animation = lightAnimation(button);
                    if (animation?.playState === 'running') animation.startTime = reference.startTime;
                }
            }
        }
    };
    const scheduleSync = () => {
        if (!syncFrame) syncFrame = requestAnimationFrame(syncEdges);
    };
    new MutationObserver(records => {
        if (records.some(({ target, attributeName }) =>
            (attributeName === 'aria-expanded' && target.matches('.store-category-nav > button')) ||
            (attributeName === 'aria-hidden' && target.matches('.sheet-carousel-slide, .product-carousel-slide')) ||
            (attributeName === 'class' && target.matches('.store-accordion-panel'))
        )) scheduleSync();
    }).observe(store, {
        subtree: true,
        attributes: true,
        attributeFilter: ['aria-expanded', 'aria-hidden', 'class']
    });
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            nearViewport = entries[entries.length - 1].isIntersecting;
            // An offscreen border need not run its catch-up animation.
            if (!nearViewport && catchups.size) {
                cancelAnimationFrame(catchupFrame);
                catchupFrame = 0;
                for (const element of catchups.keys()) {
                    element.style.removeProperty('--store-edge-angle');
                    startLocalEdge(element);
                }
                catchups.clear();
            }
        }, { rootMargin: '300px' }).observe(store);
    }
    const onMotionPreferenceChange = () => {
        for (const animation of localAnimations.values()) animation.cancel();
        localAnimations.clear();
        edgeClock = null;
        store.removeAttribute('data-local-edge-motion');
        if (!reduceMotion.matches) {
            enableLocalEdges();
            store.querySelectorAll(edgeSelector).forEach(element => {
                if (!isSelected(element) && !catchups.has(element)) startLocalEdge(element);
            });
            scheduleSync();
        }
    };
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onMotionPreferenceChange);
    else reduceMotion.addListener(onMotionPreferenceChange);
    const onDesktopChange = () => {
        if (!desktopStore.matches) {
            const angle = readAngle(store);
            for (const [element, animation] of localAnimations) {
                if (animation.effect?.target !== element) {
                    stopLocalEdge(element);
                    writeAngle(element, angle);
                }
            }
        }
        scheduleSync();
    };
    if (desktopStore.addEventListener) desktopStore.addEventListener('change', onDesktopChange);
    else desktopStore.addListener(onDesktopChange);
    window.addEventListener('pageshow', scheduleSync);
    scheduleSync();
})();

;

(() => {
    const section = document.getElementById('videos');
    const category = document.getElementById('store-nav-video');
    const carousel = section.querySelector('.video-product-carousel');
    let active = null;
    let releasePrevious = null;

    const formatTime = seconds => {
        const whole = Math.floor(seconds || 0);
        return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
    };
    const translate = key => translateSiteString(key, document.documentElement.lang.slice(0, 2));
    const labelButton = (button, key) => {
        button.setAttribute('data-i18n-original-aria-label', key);
        button.setAttribute('aria-label', translate(key));
        button.setAttribute('data-i18n-original-title', key);
        button.title = translate(key);
    };
    const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;

    section.querySelectorAll('[data-video-preview]').forEach(stage => {
        const card = stage.closest('.video-product-card');
        const video = stage.querySelector('video');
        const screenMotionMedia = stage.querySelector('.video-preview-media');
        const control = name => stage.querySelector('[data-video-' + name + ']');
        const launch = control('play');
        const toggle = control('toggle');
        const restart = control('restart');
        const fullscreen = control('fullscreen');
        const back = control('close');
        const controls = control('controls');
        const seek = control('seek');
        const elapsed = control('elapsed');
        const duration = control('duration');
        const status = control('status');
        let idleTimer = 0;
        let lastControlActivity = 0;
        let videoSourcePrepared = false;
        let timelineFrame = 0;
        let changingScreen = false;
        let originalAttempted = false;
        let releaseTimer = 0;
        let scrubbing = false;
        let lastPointerX = null;
        let lastPointerY = null;
        let screenScroll = null;
        let stablePlayerScroll = null;
        let scrollCaptureTimer = 0;
        let userScrollPending = false;
        let scrollAnchorStyles = null;
        let screenMotion = null;
        let screenMotionPromise = Promise.resolve();
        const desktopVideoMode = window.matchMedia('(min-width: 768px)');
        const prioritizePoster = () => {
            const poster = stage.querySelector('.video-preview-poster');
            if (!poster) return;
            poster.loading = desktopVideoMode.matches ? 'eager' : 'lazy';
            poster.fetchPriority = desktopVideoMode.matches ? 'high' : 'auto';
        };
        prioritizePoster();
        desktopVideoMode.addEventListener('change', prioritizePoster);
        let desktopPlayIntent = 0;
        let desktopPlayPending = false;
        let mobilePlayIntent = 0;
        let mobilePlayPending = false;
        let wasFull = false;
        let closing = false;
        let customFullscreen = false;
        let nativeFullscreenSession = false;
        let cardSizingSnapshot = null;
        let screenChangeWaiter = null;
        const player = { card, close };
        const waitForFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
        const syncFullscreenAvailability = () => {
            fullscreen.hidden = desktopVideoMode.matches;
            fullscreen.tabIndex = desktopVideoMode.matches ? -1 : 0;
        };
        syncFullscreenAvailability();
        desktopVideoMode.addEventListener('change', syncFullscreenAvailability);
        const screenMotionClass = direction => direction === 'enter' ? 'is-screen-revealing' : 'is-screen-dismissing';
        function clearScreenMotionClasses() {
            stage.classList.remove('is-screen-revealing', 'is-screen-dismissing');
        }
        function animateScreenMedia(direction, keepClass = false) {
            if (!desktopVideoMode.matches || isNativeVideo() || !screenMotionMedia ||
                window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                clearScreenMotionClasses();
                return Promise.resolve();
            }

            clearScreenMotionClasses();
            const className = screenMotionClass(direction);
            const animationName = direction === 'enter' ? 'video-screen-fade-scale-in' : 'video-screen-fade-scale-out';
            void screenMotionMedia.offsetWidth;
            stage.classList.add(className);

            return new Promise(resolve => {
                let finished = false;
                const finish = event => {
                    if (event && (event.target !== screenMotionMedia || event.animationName !== animationName)) return;
                    if (finished) return;
                    finished = true;
                    clearTimeout(fallback);
                    screenMotionMedia.removeEventListener('animationend', finish);
                    screenMotionMedia.removeEventListener('animationcancel', finish);
                    if (!keepClass) stage.classList.remove(className);
                    resolve();
                };
                const fallback = setTimeout(finish, 280);
                screenMotionMedia.addEventListener('animationend', finish);
                screenMotionMedia.addEventListener('animationcancel', finish);
            });
        }

        function reserveCardFlow() {
            if (cardSizingSnapshot === null) {
                cardSizingSnapshot = {
                    height: card.style.height,
                    minHeight: card.style.minHeight
                };
            }
            const height = card.getBoundingClientRect().height;
            card.style.setProperty('--video-screen-reserve', height + 'px');
            card.style.height = height + 'px';
            card.style.minHeight = height + 'px';
            card.classList.add('is-screen-reserved');
        }
        function releaseCardFlow() {
            card.classList.remove('is-screen-reserved');
            card.style.removeProperty('--video-screen-reserve');
            if (cardSizingSnapshot !== null) {
                card.style.height = cardSizingSnapshot.height;
                card.style.minHeight = cardSizingSnapshot.minHeight;
                cardSizingSnapshot = null;
            }
        }

        const isExpanded = () => active === player;
        const isNativeVideo = () => Boolean(video.webkitDisplayingFullscreen || video.webkitPresentationMode === 'fullscreen');
        const isFull = () => fullscreenElement() === stage || isNativeVideo() || customFullscreen || stage.classList.contains('is-player-fullscreen');
        function prepareVideoSource() {
            if (videoSourcePrepared || !video.dataset.videoSrc || (active && active !== player)) return;
            if (desktopVideoMode.matches) video.preload = 'metadata';
            else {
                video.playsInline = true;
                video.setAttribute('playsinline', '');
                video.setAttribute('webkit-playsinline', '');
            }
            if (video.dataset.poster) video.poster = video.dataset.poster;
            video.src = video.dataset.videoSrc;
            videoSourcePrepared = true;
        }
        const scheduleIdle = () => {
            clearTimeout(idleTimer);
            idleTimer = 0;
            if (!isExpanded() || (video.paused && !video.ended) ||
                window.matchMedia('(hover: none), (pointer: coarse), (max-width: 767.98px)').matches ||
                (!desktopVideoMode.matches && !isFull())) {
                stage.classList.remove('is-idle');
                return;
            }
            // Keep an already-hidden control layer hidden when playback ends.
            if (video.ended) return;
            const remaining = Math.max(0, 3000 - (performance.now() - lastControlActivity));
            idleTimer = setTimeout(() => {
                idleTimer = 0;
                if (isExpanded() && !video.paused && !video.ended && !scrubbing) stage.classList.add('is-idle');
            }, remaining);
        };
        const wake = () => {
            lastControlActivity = performance.now();
            clearTimeout(idleTimer);
            stage.classList.remove('is-idle');
            scheduleIdle();
        };
        const hideControls = () => {
            if (!desktopVideoMode.matches || !isExpanded() || video.paused || video.ended) return;
            clearTimeout(idleTimer);
            idleTimer = 0;
            stage.classList.add('is-idle');
        };
        function updateTimeline() {
            const length = Number.isFinite(video.duration) ? video.duration : 0;
            const time = scrubbing ? Number(seek.value) : video.currentTime;
            const totalLabel = formatTime(length);
            const currentLabel = formatTime(time);
            if (seek.disabled !== !length) seek.disabled = !length;
            if (length && Number(seek.max) !== length) seek.max = String(length);
            if (!scrubbing && length && Number(seek.value) !== time) seek.value = String(time);
            const played = (length ? time / length * 100 : 0) + '%';
            if (seek.style.getPropertyValue('--played') !== played) seek.style.setProperty('--played', played);
            if (duration.textContent !== totalLabel) duration.textContent = totalLabel;
            if (elapsed.textContent !== currentLabel) elapsed.textContent = currentLabel;
            const timeLabel = currentLabel + ' / ' + totalLabel;
            if (seek.getAttribute('aria-valuetext') !== timeLabel) seek.setAttribute('aria-valuetext', timeLabel);
        }
        let lastTimelineUpdate = 0;
        function tick(now) {
            if (now - lastTimelineUpdate >= 32) {
                updateTimeline();
                lastTimelineUpdate = now;
            }
            timelineFrame = video.paused || !isExpanded() ? 0 : requestAnimationFrame(tick);
        }
        function updatePlayback() {
            const playing = isExpanded() && !video.paused && !video.ended;
            stage.classList.toggle('is-playing', playing);
            toggle.dataset.playerState = playing ? 'playing' : 'paused';
            labelButton(toggle, playing ? 'Pause' : 'Play');
            cancelAnimationFrame(timelineFrame);
            timelineFrame = 0;
            if (playing && desktopVideoMode.matches) timelineFrame = requestAnimationFrame(tick);
            else updateTimeline();
            scheduleIdle();
        }
        function setScrollAnchoring(enabled) {
            const root = document.documentElement;
            const body = document.body;
            if (!enabled) {
                if (!scrollAnchorStyles) {
                    scrollAnchorStyles = {
                        root: root.style.overflowAnchor,
                        body: body.style.overflowAnchor
                    };
                }
                root.style.overflowAnchor = 'none';
                body.style.overflowAnchor = 'none';
            } else if (scrollAnchorStyles) {
                root.style.overflowAnchor = scrollAnchorStyles.root;
                body.style.overflowAnchor = scrollAnchorStyles.body;
                scrollAnchorStyles = null;
            }
        }
        function restorePageScroll(position) {
            if (!position) return;
            const restore = () => {
                const root = document.documentElement;
                const previousBehavior = root.style.scrollBehavior;
                root.style.scrollBehavior = 'auto';
                window.scrollTo(position.x, position.y);
                root.style.scrollBehavior = previousBehavior;
            };
            restore();
            requestAnimationFrame(restore);
            requestAnimationFrame(() => requestAnimationFrame(restore));
        }
        function moveVideoBetweenScreens(entering) {
            if (!desktopVideoMode.matches || isNativeVideo()) {
                stage.classList.remove('is-screen-moving');
                if (!entering) {
                    releaseCardFlow();
                    clearScreenMotionClasses();
                }
                screenMotionPromise = Promise.resolve();
                return;
            }
            if (typeof screenMotion?.cancel === 'function') screenMotion.cancel();
            // Switch layout while masked, then reveal the player around the viewport
            // center. No rectangle measurement or lateral interpolation is involved.
            const motion = {};
            screenMotion = motion;
            stage.classList.add('is-screen-moving', 'is-screen-transitioning');
            screenMotionPromise = (async () => {
                await waitForFrame();
                await waitForFrame();
                if (screenMotion !== motion) return;
                if (!entering) {
                    releaseCardFlow();
                    if (screenScroll) restorePageScroll(screenScroll);
                    await waitForFrame();
                    await waitForFrame();
                    if (screenScroll) {
                        setScrollAnchoring(true);
                        restorePageScroll(screenScroll);
                        screenScroll = null;
                    }
                }
                stage.classList.remove('is-screen-moving');
                await waitForFrame();
                if (screenMotion !== motion) return;
                stage.classList.remove('is-screen-transitioning');
                if (entering) await animateScreenMedia('enter');
                else {
                    stage.classList.remove('is-screen-dismissing');
                    await animateScreenMedia('enter');
                }
                if (screenMotion === motion) screenMotion = null;
            })();
        }
        function settleNativeScreen(full) {
            // Native fullscreen owns the geometry. Fade through the layout handoff
            // instead of measuring a fullscreen rectangle and translating it back.
            if (typeof screenMotion?.cancel === 'function') screenMotion.cancel();
            screenMotion = null;
            if (full && isNativeVideo()) {
                // Safari's native video player is rendered outside the page layer;
                // fading its DOM ancestor can blank the native surface.
                stage.classList.remove('is-screen-moving', 'is-screen-transitioning');
                screenMotionPromise = Promise.resolve();
                return;
            }
            stage.classList.add('is-screen-moving', 'is-screen-transitioning');
            if (full) {
                const motion = {};
                screenMotion = motion;
                screenMotionPromise = (async () => {
                    await waitForFrame();
                    await waitForFrame();
                    if (screenMotion !== motion) return;
                    stage.classList.remove('is-screen-moving');
                    await waitForFrame();
                    if (screenMotion !== motion) return;
                    stage.classList.remove('is-screen-transitioning');
                    await animateScreenMedia('enter');
                    if (screenMotion === motion) screenMotion = null;
                })();
                return;
            }
            const position = screenScroll;
            const motion = {};
            screenMotion = motion;
            screenMotionPromise = (async () => {
                await waitForFrame();
                await waitForFrame();
                if (screenMotion !== motion) return;
                restorePageScroll(position);
                await waitForFrame();
                restorePageScroll(position);
                await waitForFrame();
                // Keep the frame hidden until the fullscreen top layer and card flow
                // have both returned to their settled document positions.
                releaseCardFlow();
                restorePageScroll(position);
                await waitForFrame();
                stage.classList.remove('is-screen-moving');
                stablePlayerScroll = position;
                setScrollAnchoring(true);
                restorePageScroll(position);
                if (screenScroll === position) screenScroll = null;
                nativeFullscreenSession = false;
                await waitForFrame();
                if (screenMotion !== motion) return;
                stage.classList.remove('is-screen-dismissing');
                stage.classList.remove('is-screen-transitioning');
                await animateScreenMedia('enter');
                if (screenMotion === motion) screenMotion = null;
            })();
        }
        function updateScreen() {
            const full = isFull();
            const screenChanged = full !== wasFull;
            if (screenChanged && nativeFullscreenSession) {
                stage.classList.add('is-screen-moving');
                if (full && isNativeVideo()) stage.classList.remove('is-screen-transitioning');
                else stage.classList.add('is-screen-transitioning');
            }
            stage.classList.toggle('is-fullscreen', full);
            if (screenChanged) {
                if (nativeFullscreenSession) settleNativeScreen(full);
                else moveVideoBetweenScreens(full);
            }
            wasFull = full;
            if (screenChangeWaiter && full === screenChangeWaiter.target) {
                const resolve = screenChangeWaiter.resolve;
                clearTimeout(screenChangeWaiter.timer);
                screenChangeWaiter = null;
                resolve();
            }
            const resetStageScroll = () => {
                stage.scrollTop = 0;
                stage.scrollLeft = 0;
            };
            resetStageScroll();
            requestAnimationFrame(resetStageScroll);
            fullscreen.setAttribute('aria-pressed', String(full));
            labelButton(fullscreen, full ? 'Exit fullscreen' : 'Fullscreen');
            if (screenScroll) {
                const position = screenScroll;
                if (full) {
                    setScrollAnchoring(false);
                    restorePageScroll(position);
                } else if (nativeFullscreenSession) {
                    stablePlayerScroll = position;
                    restorePageScroll(position);
                } else {
                    stablePlayerScroll = position;
                    restorePageScroll(position);
                    requestAnimationFrame(() => requestAnimationFrame(() => {
                        if (isFull()) return;
                        setScrollAnchoring(true);
                        restorePageScroll(position);
                        if (screenScroll === position) screenScroll = null;
                    }));
                }
            }
            wake();
        }
        function waitForScreenState(target) {
            if (isFull() === target) return Promise.resolve();
            if (screenChangeWaiter) {
                clearTimeout(screenChangeWaiter.timer);
                screenChangeWaiter.resolve();
            }
            return new Promise(resolve => {
                const timer = setTimeout(() => {
                    if (screenChangeWaiter?.resolve === resolve) screenChangeWaiter = null;
                    resolve();
                }, 1600);
                screenChangeWaiter = { target, resolve, timer };
            });
        }
        function cancelScreenChangeWaiter() {
            if (!screenChangeWaiter) return;
            clearTimeout(screenChangeWaiter.timer);
            const resolve = screenChangeWaiter.resolve;
            screenChangeWaiter = null;
            resolve();
        }
        function captureScreenScroll() {
            const position = { x: window.scrollX, y: window.scrollY };
            stablePlayerScroll = position;
            screenScroll = position;
            userScrollPending = false;
            clearTimeout(scrollCaptureTimer);
            setScrollAnchoring(false);
        }
        async function exitScreen() {
            if (customFullscreen || stage.classList.contains('is-player-fullscreen')) {
                if (desktopVideoMode.matches) {
                    await animateScreenMedia('exit', true);
                    stage.classList.add('is-screen-moving');
                    stage.classList.add('is-screen-transitioning');
                    await waitForFrame();
                }
                if (stage.matches(':popover-open')) stage.hidePopover();
                stage.removeAttribute('popover');
                stage.classList.remove('is-player-fullscreen');
                customFullscreen = false;
                updateScreen();
            } else if (fullscreenElement() === stage) {
                if (desktopVideoMode.matches) {
                    await animateScreenMedia('exit', true);
                    stage.classList.add('is-screen-moving');
                    stage.classList.add('is-screen-transitioning');
                    await waitForFrame();
                }
                const exit = document.exitFullscreen || document.webkitExitFullscreen;
                await exit.call(document);
            } else if (isNativeVideo()) {
                video.webkitExitFullscreen();
            }
        }
        async function changeScreen() {
            if (desktopVideoMode.matches || changingScreen || !isExpanded()) return;
            const entering = !isFull();
            if (entering && !screenScroll) {
                captureScreenScroll();
            }
            changingScreen = true;
            try {
                if (isFull()) {
                    const changed = waitForScreenState(false);
                    await exitScreen();
                    await changed;
                } else {
                    const request = stage.requestFullscreen || stage.webkitRequestFullscreen;
                    const nativeVideoOnly = !(request && document.fullscreenEnabled !== false) && Boolean(video.webkitEnterFullscreen);
                    if (!nativeVideoOnly) reserveCardFlow();
                    if (desktopVideoMode.matches) {
                        stage.classList.add('is-screen-moving');
                        if (!nativeVideoOnly) stage.classList.add('is-screen-transitioning');
                    }
                    if (request && document.fullscreenEnabled !== false) {
                        const changed = waitForScreenState(true);
                        nativeFullscreenSession = true;
                        try {
                            await request.call(stage);
                        } catch (error) {
                            nativeFullscreenSession = false;
                            cancelScreenChangeWaiter();
                            throw error;
                        }
                        await changed;
                        if (!isFull()) throw new Error('Fullscreen request did not activate');
                    } else if (video.webkitEnterFullscreen) {
                        nativeFullscreenSession = true;
                        video.webkitEnterFullscreen();
                    }
                    else throw new Error('No native fullscreen');
                }
            } catch {
                if (entering && isExpanded() && !isFull()) {
                    nativeFullscreenSession = false;
                    if (stage.showPopover) {
                        stage.setAttribute('popover', 'manual');
                        stage.classList.add('is-player-fullscreen');
                        stage.showPopover();
                    } else {
                        // Preserve the same fixed viewport presentation where native fullscreen
                        // and the Popover API are unavailable, while keeping the card in flow.
                        customFullscreen = true;
                    }
                } else if (isExpanded()) {
                    status.textContent = translate('Fullscreen is unavailable in this browser');
                }
            } finally {
                if (!isExpanded() && isFull()) await exitScreen();
                updateScreen();
                if (nativeFullscreenSession || stage.classList.contains('is-screen-transitioning')) await screenMotionPromise;
                changingScreen = false;
            }
        }
        function play() {
            status.textContent = '';
            if (video.ended) video.currentTime = 0;
            if (desktopVideoMode.matches) {
                const intent = ++desktopPlayIntent;
                desktopPlayPending = true;
                stage.classList.add('is-play-pending');
                Promise.resolve(window.SantilavaPlayback.play(video)).then(() => {
                    if (intent !== desktopPlayIntent || !isExpanded()) {
                        video.pause();
                        return;
                    }
                    desktopPlayPending = false;
                    stage.classList.remove('is-play-pending');
                    updatePlayback();
                }).catch(error => {
                    if (intent !== desktopPlayIntent) return;
                    desktopPlayPending = false;
                    stage.classList.remove('is-play-pending');
                    if (isExpanded() && error.name !== 'AbortError' && !video.error) {
                        status.textContent = translate('Preview unavailable in this browser');
                    }
                    updatePlayback();
                });
                return;
            }
            const intent = ++mobilePlayIntent;
            mobilePlayPending = true;
            Promise.resolve(window.SantilavaPlayback.play(video)).then(() => {
                if (intent !== mobilePlayIntent || !isExpanded()) return;
                mobilePlayPending = false;
                updatePlayback();
            }).catch(error => {
                if (intent !== mobilePlayIntent) return;
                mobilePlayPending = false;
                if (isExpanded() && error.name !== 'AbortError' && !video.error) {
                    status.textContent = translate('Preview unavailable in this browser');
                }
                updatePlayback();
            });
        }
        function open() {
            if (isExpanded()) return;
            if (active) active.close(false);
            releasePrevious?.();
            active = player;
            controls.inert = back.inert = false;
            launch.inert = true;
            stage.classList.add('is-player-active');
            carousel.classList.add('has-active-player');
            originalAttempted = false;
            wake();
            prepareVideoSource();
            play();
            toggle.focus({ preventScroll: true });
            requestAnimationFrame(() => requestAnimationFrame(() => {
                if (isExpanded() && !isFull()) stablePlayerScroll = { x: window.scrollX, y: window.scrollY };
            }));
        }
        function finishClose(returnFocus) {
            if (active === player) active = null;
            mobilePlayIntent++;
            mobilePlayPending = false;
            if (desktopVideoMode.matches) {
                desktopPlayIntent++;
                desktopPlayPending = false;
            }
            video.pause();
            scrubbing = false;
            clearTimeout(idleTimer);
            clearTimeout(scrollCaptureTimer);
            userScrollPending = false;
            cancelAnimationFrame(timelineFrame);
            timelineFrame = 0;
            stage.classList.remove('is-ready', 'is-idle', 'is-playing', 'is-play-pending', 'is-player-active');
            customFullscreen = false;
            stage.classList.remove('is-fullscreen', 'is-screen-moving', 'is-player-fullscreen');
            clearScreenMotionClasses();
            if (stage.matches(':popover-open')) stage.hidePopover();
            stage.removeAttribute('popover');
            releaseCardFlow();
            carousel.classList.remove('has-active-player');
            stablePlayerScroll = null;
            launch.inert = false;
            controls.inert = back.inert = true;
            status.textContent = '';
            // Keep the paused frame during the fade back to the poster.
            const release = () => {
                clearTimeout(releaseTimer);
                video.removeAttribute('src');
                video.preload = 'none';
                video.load();
                videoSourcePrepared = false;
                releasePrevious = null;
            };
            releasePrevious = release;
            // Keep the paused frame mounted until the fullscreen-to-card geometry settles.
            releaseTimer = setTimeout(release, 760);
            if (returnFocus) launch.focus({ preventScroll: true });
        }
        function close(returnFocus = true) {
            if (!isExpanded() || closing) return;
            if (isFull() || stage.classList.contains('is-screen-dismissing')) {
                closing = true;
                const changed = isFull() ? waitForScreenState(false) : Promise.resolve();
                Promise.resolve(isFull() ? exitScreen() : undefined)
                    .catch(() => {})
                    .then(() => {
                        return changed;
                    })
                    .then(() => {
                        updateScreen();
                        return screenMotionPromise;
                    })
                    .finally(() => {
                        closing = false;
                        updateScreen();
                        finishClose(returnFocus);
                    });
                return;
            }
            finishClose(returnFocus);
        }

        controls.inert = back.inert = true;
        seek.step = '0.01';
        seek.disabled = true;
        launch.addEventListener('click', open);
        toggle.addEventListener('click', () => {
            if (desktopVideoMode.matches) {
                if (desktopPlayPending || !video.paused) {
                    desktopPlayIntent++;
                    desktopPlayPending = false;
                    stage.classList.remove('is-play-pending');
                    video.pause();
                    updatePlayback();
                } else {
                    play();
                }
                return;
            }
            if (mobilePlayPending || !video.paused) {
                mobilePlayIntent++;
                mobilePlayPending = false;
                video.pause();
                updatePlayback();
            } else play();
        });
        restart.addEventListener('click', () => {
            if (video.readyState > 0) video.currentTime = 0;
            play();
        });
        back.addEventListener('click', () => close());
        fullscreen.addEventListener('click', changeScreen);
        const markUserScroll = () => {
            if (isExpanded() && !isFull()) userScrollPending = true;
        };
        player.markUserScroll = markUserScroll;
        fullscreen.addEventListener('pointerdown', () => {
            if (!isExpanded() || isFull() || screenScroll) return;
            captureScreenScroll();
        }, true);
        fullscreen.addEventListener('keydown', event => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            if (!isExpanded() || isFull() || screenScroll) return;
            captureScreenScroll();
        }, true);
        player.onScroll = () => {
            if (!userScrollPending || !isExpanded() || isFull() || changingScreen || screenScroll) return;
            clearTimeout(scrollCaptureTimer);
            scrollCaptureTimer = setTimeout(() => {
                if (userScrollPending && isExpanded() && !isFull() && !changingScreen && !screenScroll) {
                    stablePlayerScroll = { x: window.scrollX, y: window.scrollY };
                    userScrollPending = false;
                }
            }, 120);
        };
        seek.addEventListener('input', () => {
            if (Number.isFinite(video.duration)) video.currentTime = Number(seek.value);
            updateTimeline();
            wake();
        });
        // The carousel listens for horizontal drags. A timeline gesture belongs to the player.
        stage.addEventListener('pointerdown', event => {
            lastPointerX = event.clientX;
            lastPointerY = event.clientY;
            if (!isExpanded()) return;
            event.stopPropagation();
            if (desktopVideoMode.matches && event.target === video && !video.paused && !video.ended) return;
            scrubbing = event.target === seek;
            wake();
        });
        const endGesture = event => {
            if (!isExpanded()) return;
            event.stopPropagation();
            if (desktopVideoMode.matches && event.target === video && !video.paused && !video.ended) return;
            scrubbing = false;
            wake();
        };
        stage.addEventListener('pointerup', endGesture);
        stage.addEventListener('pointercancel', endGesture);
        video.addEventListener('click', () => {
            if (desktopVideoMode.matches && isExpanded() && !video.paused && !video.ended) hideControls();
        });
        stage.addEventListener('pointerenter', event => {
            if (!desktopVideoMode.matches || event.pointerType !== 'mouse') return;
            prepareVideoSource();
            wake();
        }, { passive: true });
        stage.addEventListener('pointermove', event => {
            const moved = event.clientX !== lastPointerX || event.clientY !== lastPointerY;
            lastPointerX = event.clientX;
            lastPointerY = event.clientY;
            if (moved) wake();
        }, { passive: true });
        stage.addEventListener('pointerleave', () => {
            if (!desktopVideoMode.matches) wake();
        });
        stage.addEventListener('focusin', wake);
        stage.addEventListener('focusout', () => {
            if (!desktopVideoMode.matches) wake();
        });
        stage.addEventListener('keydown', event => {
            if (!isExpanded()) return;
            wake();
            if (event.key === 'Escape' && isFull()) {
                event.preventDefault();
                changeScreen();
            } else if (event.key === 'Escape' && !isFull()) {
                close();
            }
        });
        seek.addEventListener('keydown', event => {
            const delta = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
            if (!delta || !Number.isFinite(video.duration)) return;
            event.preventDefault();
            video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + delta));
            updateTimeline();
        });
        for (const event of ['loadedmetadata', 'durationchange', 'timeupdate', 'seeked']) video.addEventListener(event, updateTimeline);
        video.addEventListener('play', () => {
            if (desktopVideoMode.matches && isExpanded()) lastControlActivity = performance.now();
            updatePlayback();
        });
        for (const event of ['pause', 'ended']) video.addEventListener(event, updatePlayback);
        for (const event of ['loadeddata', 'playing']) video.addEventListener(event, () => {
            if (isExpanded()) stage.classList.add('is-ready');
        });
        video.addEventListener('error', () => {
            if (!isExpanded()) return;
            if (!originalAttempted && video.dataset.videoOriginal && video.error?.code === 4) {
                originalAttempted = true;
                video.src = video.dataset.videoOriginal;
                videoSourcePrepared = true;
                play();
            } else {
                status.textContent = translate('Preview unavailable in this browser');
                wake();
            }
        });
        for (const event of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(event, updateScreen);
        video.addEventListener('webkitbeginfullscreen', updateScreen);
        video.addEventListener('webkitendfullscreen', updateScreen);
        updateScreen();
        updatePlayback();
    });

    // Route global scroll input to the active player only.
    const markActivePlayerScroll = () => active?.markUserScroll();
    window.addEventListener('wheel', markActivePlayerScroll, { passive: true });
    window.addEventListener('touchmove', markActivePlayerScroll, { passive: true });
    window.addEventListener('keydown', event => {
        if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) markActivePlayerScroll();
    }, true);
    window.addEventListener('scroll', () => active?.onScroll(), { passive: true });

    const watchVisibility = new MutationObserver(() => {
        if (active && (section.hidden || category.getAttribute('aria-expanded') !== 'true' || active.card.inert)) active.close(false);
    });
    watchVisibility.observe(category, { attributes: true, attributeFilter: ['aria-expanded'] });
    watchVisibility.observe(section, { attributes: true, attributeFilter: ['hidden'] });
    section.querySelectorAll('.video-product-card').forEach(card => {
        watchVisibility.observe(card, { attributes: true, attributeFilter: ['inert', 'aria-hidden'] });
    });
    window.addEventListener('pagehide', () => active?.close(false));
})();


;

(() => {
    // Suspend ambient animation outside the viewport, with a smaller
    // preparation margin on resource-constrained devices.
    const constrained = navigator.connection?.saveData ||
        (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
        (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    if (constrained) document.documentElement.setAttribute('data-resource-constrained', '');
    if (!('IntersectionObserver' in window) ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            entry.target.toggleAttribute('data-motion-dormant', !entry.isIntersecting);
        }
    }, { rootMargin: constrained ? '250px 0px' : '500px 0px' });
    ['hero', 'partituras', 'contacto'].map(id => document.getElementById(id))
        .filter(Boolean).forEach(section => observer.observe(section));
})();

