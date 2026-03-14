# 🌌 GALAKTYKA — Universe Simulator 🚀

> *Explore the cosmos, one click at a time!* ✨

Welcome to **GALAKTYKA**, an interactive universe simulator built with pure HTML, CSS, and JavaScript! 🌟 Dive into a cosmic adventure where you can create, observe, and manipulate celestial objects in real-time. Watch stars twinkle ⭐, planets orbit 🪐, black holes devour 🌀, and supernovae explode 💥 in a stunning sci-fi environment.

## 🎯 Features

Here's what makes GALAKTYKA out of this world 🌍:

| Feature | Description | Emoji |
|---------|-------------|-------|
| **⭐ Star Creation** | Spawn radiant stars with pulsing coronas and gravitational pull. | ⭐ |
| **🪐 Planetary Systems** | Add planets that orbit stars, complete with rings, moons, and atmospheres. | 🪐 |
| **🌀 Black Holes** | Unleash destructive black holes that warp spacetime and consume nearby objects. | 🌀 |
| **💥 Supernovae** | Trigger massive explosions that birth nebulae and shockwaves. | 💥 |
| **☄️ Comets** | Launch comets with trailing particle effects and gravitational influences. | ☄️ |
| **🌌 Nebulae** | Generate colorful, swirling nebulae for a dreamy backdrop. | 🌌 |
| **🎮 Interactive HUD** | Real-time stats, coordinates, and FPS display with neon glows. | 🎮 |
| **📱 Touch & Mouse Support** | Works on desktop and mobile devices. | 📱 |
| **🎨 Sci-Fi Aesthetics** | Neon colors, glows, and animations for an immersive experience. | 🎨 |

## 🚀 How to Use

1. **Clone or Download**: Get the project files. 📁
2. **Open in Browser**: Simply open `index.html` in any modern web browser. No server needed! 🌐
3. **Select a Tool**: Use the toolbar at the bottom to choose what to create (e.g., ⭐ Star, 🌀 Black Hole).
4. **Click/Tap**: Click or tap on the canvas to add objects at that position.
5. **Observe**: Watch the physics unfold—gravity, orbits, and events happen automatically. 👀
6. **Clear Universe**: Hit the 🗑️ Clear button to reset and start anew.

### Keyboard Shortcuts
- None yet! 😎 (Future feature? 🚀)

### Example Code Snippet
Here's a peek at how stars are created in `script.js`:

```javascript
function createStar(x, y) {
  const color = STAR_COLORS[randInt(0, STAR_COLORS.length)];
  const mass = rand(15, 60);
  stars.push({
    x, y,
    r: mass * 0.18,
    color,
    mass,
    age: 0,
    // ... more properties
  });
  spawnParticles(x, y, 30, color, 3, 1.5, 2);
  totalMass += mass;
  showNotif('GWIAZDA POWSTAŁA', '#00f5ff');
}
```

## 📸 Screenshots

*(Add images here if available)*  
![Galaxy Simulation](images/screenshot1.png) 🌠  
![HUD and Toolbar](images/screenshot2.png) 🖥️

## 🛠️ Technologies Used

- **HTML5**: Structure and canvas for rendering. 🏗️
- **CSS3**: Styling with custom properties, gradients, and animations. 🎨
- **JavaScript (ES6+)**: Core logic, physics simulations, and event handling. 💻
- **Canvas API**: High-performance 2D graphics rendering. 🖼️
- **Google Fonts**: Orbitron and Share Tech Mono for that retro-futuristic vibe. 🔤

## 📊 Project Structure

```
galaktyka/
├── index.html          # Main HTML file with canvas and UI 📄
├── style.css           # CSS for styling, animations, and HUD 🎨
├── script.js           # JavaScript for simulation logic and rendering 💻
├── images/             # Folder for screenshots or assets (if any) 📸
└── README.md           # This file! 📖
```

## 🎉 Fun Facts

- **Realistic Physics**: Gravity calculations based on mass and distance. ⚖️
- **Particle Effects**: Thousands of particles for explosions and trails. 💫
- **Performance Optimized**: Runs smoothly at 60 FPS on most devices. 🏎️
- ~~No asteroids yet~~ (Coming soon! 🪨)
- **Open Source**: Feel free to fork and add features like wormholes! 🐛

## 🤝 Contributing

Got ideas? 🌟  
- Fork the repo. 🍴
- Make changes. 🔧
- Submit a pull request. 📤
- Let's make the universe even more awesome! 🚀

## 🙏 Acknowledgments

Inspired by space documentaries, sci-fi games, and the wonders of the cosmos. Special thanks to the web dev community for awesome tutorials. 🌍❤️

---

*Made with ❤️ and ☕ by [Your Name]. Explore the stars! 🌟*

---

### Project Description

**English:**  
This project is an interactive universe simulator called "GALAKTYKA" (Galaxy), developed using HTML, CSS, and JavaScript. It creates a real-time simulation of a cosmic environment where users can add and interact with celestial objects such as stars, planets, black holes, comets, and nebulae. The application uses HTML5 Canvas for rendering, features a sci-fi-inspired HUD (heads-up display) showing statistics like object counts and coordinates, and includes a toolbar for selecting tools. Physics simulations include gravity, orbital mechanics, particle effects, and events like supernovae. The design emphasizes visual effects with neon colors, glows, and animations to create an immersive space experience. It's a single-page web app that runs in the browser, with touch and mouse support for adding objects.

**Polish:**  
Ten projekt to interaktywny symulator wszechświata o nazwie "GALAKTYKA", opracowany przy użyciu HTML, CSS i JavaScript. Tworzy symulację w czasie rzeczywistym środowiska kosmicznego, gdzie użytkownicy mogą dodawać i współdziałać z obiektami niebieskimi, takimi jak gwiazdy, planety, czarne dziury, komety i mgławice. Aplikacja wykorzystuje HTML5 Canvas do renderowania, zawiera sci-fi inspirowany HUD (heads-up display) wyświetlający statystyki, takie jak liczba obiektów i współrzędne, oraz pasek narzędzi do wyboru narzędzi. Symulacje fizyczne obejmują grawitację, mechanikę orbitalną, efekty cząsteczkowe i zdarzenia, takie jak supernowe. Projekt kładzie nacisk na efekty wizualne z neonowymi kolorami, poświatami i animacjami, aby stworzyć immersyjne doświadczenie kosmiczne. Jest to jednostronna aplikacja webowa działająca w przeglądarce, z obsługą dotyku i myszki do dodawania obiektów.

### Most Important Functions

The most important functions in this project handle object creation, physics updates, rendering, and the main game loop. They enable interactivity, realistic simulations, and visual feedback. Below, I explain the key functions in English and Polish, including why they were used.

#### 1. **createStar(x, y)** ⭐  
**English:** This function creates a new star at the specified coordinates (x, y). It assigns random properties like color, mass, age, and visual effects (e.g., pulsing, corona glow). It also spawns initial particles for a "birth" effect and updates the total universe mass.  
**Why used:** To allow users to add stars interactively, simulating stellar formation with realistic properties and visual flair. Stars are central to the simulation as gravitational anchors for planets and other objects.  

**Polish:** Ta funkcja tworzy nową gwiazdę na określonych współrzędnych (x, y). Przypisuje losowe właściwości, takie jak kolor, masa, wiek i efekty wizualne (np. pulsowanie, poświata korony). Tworzy również początkowe cząsteczki dla efektu "narodzin" i aktualizuje całkowitą masę wszechświata.  
**Dlaczego użyta:** Aby umożliwić użytkownikom interaktywne dodawanie gwiazd, symulując formowanie się gwiazd z realistycznymi właściwościami i efektami wizualnymi. Gwiazdy są centralne dla symulacji jako grawitacyjne kotwice dla planet i innych obiektów.

#### 2. **createPlanet(x, y)** 🪐  
**English:** This function creates a planet at the given position, potentially orbiting a nearby star if one exists. It includes features like rings, moons, atmosphere, and orbital mechanics. Particles are spawned for visual effect.  
**Why used:** To simulate planetary systems, adding depth to the universe by allowing planets to orbit stars, with optional features like moons and rings for realism and variety.  

**Polish:** Ta funkcja tworzy planetę na podanej pozycji, potencjalnie orbitującą wokół pobliskiej gwiazdy, jeśli taka istnieje. Zawiera cechy takie jak pierścienie, księżyce, atmosfera i mechanika orbitalna. Tworzone są cząsteczki dla efektu wizualnego.  
**Dlaczego użyta:** Aby symulować układy planetarne, dodając głębi wszechświatowi poprzez umożliwienie planetom orbitowania wokół gwiazd, z opcjonalnymi cechami jak księżyce i pierścienie dla realizmu i różnorodności.

#### 3. **createBlackHole(x, y)** 🌀  
**English:** Creates a black hole with properties like mass, rotation, and accretion disk. It spawns particles and simulates gravitational effects on nearby objects.  
**Why used:** To introduce destructive, high-mass objects that absorb other celestial bodies, creating dynamic interactions and events like stellar consumption, enhancing the simulation's complexity.  

**Polish:** Tworzy czarną dziurę z właściwościami takimi jak masa, rotacja i dysk akrecyjny. Tworzy cząsteczki i symuluje efekty grawitacyjne na pobliskie obiekty.  
**Dlaczego użyta:** Aby wprowadzić destrukcyjne, wysokomasowe obiekty, które pochłaniają inne ciała niebieskie, tworząc dynamiczne interakcje i zdarzenia jak pochłanianie gwiazd, zwiększając złożoność symulacji.

#### 4. **triggerSupernova(x, y, radius)** 💥  
**English:** Triggers a supernova explosion at the position, spawning multiple particle types for shockwaves, colors, and effects. It can create nebulae as remnants and affects nearby objects.  
**Why used:** To simulate stellar death events, providing explosive visuals and transforming the environment (e.g., creating nebulae), which adds drama and lifecycle realism to stars.  

**Polish:** Wywołuje eksplozję supernowej na pozycji, tworząc wiele typów cząsteczek dla fal uderzeniowych, kolorów i efektów. Może tworzyć mgławice jako pozostałości i wpływa na pobliskie obiekty.  
**Dlaczego użyta:** Aby symulować zdarzenia śmierci gwiazd, dostarczając eksplozywne wizualizacje i przekształcając środowisko (np. tworząc mgławice), co dodaje dramatyzmu i realizmu cyklu życia gwiazd.

#### 5. **spawnParticles(x, y, count, color, speed, life, size)** 💫  
**English:** Generates a burst of particles at a location with specified properties (count, color, speed, lifespan, size). Particles have physics like velocity decay and alpha fading.  
**Why used:** To create visual effects for events like object creation, explosions, or trails (e.g., comet tails), making the simulation more engaging and realistic without heavy performance costs.  

**Polish:** Generuje wybuch cząsteczek w miejscu z określonymi właściwościami (liczba, kolor, prędkość, czas życia, rozmiar). Cząsteczki mają fizykę jak zanik prędkości i zanikanie alfa.  
**Dlaczego użyta:** Aby tworzyć efekty wizualne dla zdarzeń jak tworzenie obiektów, eksplozje lub ślady (np. ogony komet), czyniąc symulację bardziej angażującą i realistyczną bez dużych kosztów wydajności.

#### 6. **updateStars()** 🌟  
**English:** Updates all stars each frame: ages them, applies pulsing and drifting motion, handles gravitational pull from black holes, and triggers supernovae when they reach max age.  
**Why used:** To simulate star evolution and interactions, ensuring dynamic behavior like aging, movement, and destruction, which keeps the universe alive and changing.  

**Polish:** Aktualizuje wszystkie gwiazdy w każdej klatce: starzeje je, stosuje pulsowanie i dryfowanie, obsługuje przyciąganie grawitacyjne od czarnych dziur i wywołuje supernowe po osiągnięciu maksymalnego wieku.  
**Dlaczego użyta:** Aby symulować ewolucję i interakcje gwiazd, zapewniając dynamiczne zachowanie jak starzenie, ruch i zniszczenie, co utrzymuje wszechświat żywy i zmieniający się.

#### 7. **drawStars()** 🎨  
**English:** Renders stars on the canvas with gradients, glows, shadows, and diffraction spikes for a realistic appearance.  
**Why used:** To visually represent stars with detailed effects like coronas and spikes, enhancing the sci-fi aesthetic and making objects distinguishable.  

**Polish:** Renderuje gwiazdy na płótnie z gradientami, poświatami, cieniami i kolcami dyfrakcyjnymi dla realistycznego wyglądu.  
**Dlaczego użyta:** Aby wizualnie przedstawić gwiazdy z szczegółowymi efektami jak korony i kolce, zwiększając estetykę sci-fi i czyniąc obiekty rozpoznawalnymi.

#### 8. **loop(now)** 🔄  
**English:** The main animation loop called via requestAnimationFrame. It calculates FPS, updates all objects (stars, planets, etc.), draws the scene, and refreshes the HUD.  
**Why used:** To drive the real-time simulation, ensuring smooth updates and rendering at 60 FPS, coordinating all subsystems for a cohesive experience.  

**Polish:** Główna pętla animacji wywoływana przez requestAnimationFrame. Oblicza FPS, aktualizuje wszystkie obiekty (gwiazdy, planety itp.), rysuje scenę i odświeża HUD.  
**Dlaczego użyta:** Aby napędzać symulację w czasie rzeczywistym, zapewniając płynne aktualizacje i renderowanie przy 60 FPS, koordynując wszystkie podsystemy dla spójnego doświadczenia.

#### 9. **updateHUD()** 📊  
**English:** Updates the HUD elements with current stats (e.g., star count, coordinates) and progress bars, called periodically.  
**Why used:** To provide real-time feedback to the user about the simulation state, enhancing interactivity and immersion through visible metrics.  

**Polish:** Aktualizuje elementy HUD z bieżącymi statystykami (np. liczba gwiazd, współrzędne) i paskami postępu, wywoływane okresowo.  
**Dlaczego użyta:** Aby dostarczyć użytkownikowi informacje zwrotne w czasie rzeczywistym o stanie symulacji, zwiększając interaktywność i immersję poprzez widoczne metryki.

#### 10. **showNotif(text, color)** 🔔  
**English:** Displays a temporary notification message on screen with custom color and fade-out.  
**Why used:** To inform users of events (e.g., "STAR CREATED") without interrupting the simulation, providing subtle feedback for actions.  

**Polish:** Wyświetla tymczasowy komunikat powiadomienia na ekranie z niestandardowym kolorem i zanikaniem.  
**Dlaczego użyta:** Aby informować użytkowników o zdarzeniach (np. "GWIAZDA POWSTAŁA") bez przerywania symulacji, dostarczając subtelną informację zwrotną dla działań.

this project was created using artificial intelligence tools