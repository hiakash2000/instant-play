import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import RootLayout from "./app/RootLayout";
import GamesLayout from "./app/GamesLayout";
import Home from "./app/page";

import BallFall from "./app/games/ball-fall/page";
import Cats from "./app/games/cats-organized-neatly/page";
import Dino from "./app/games/dino/page";
import DriftBoss from "./app/games/drift-boss/page";
import DuckHunt from "./app/games/duck-hunt/page";
import Duel from "./app/games/duel/page";
import Flappy from "./app/games/flappy/page";
import FlappyDunk from "./app/games/flappy-dunk/page";
import FlowFree from "./app/games/flow-free/page";
import FruitStab from "./app/games/fruit-stab/page";
import GeometryDash from "./app/games/geometry-dash/page";
import JumpUp from "./app/games/jump-up/page";
import Pacman from "./app/games/pacman/page";
import RoadFighter from "./app/games/road-fighter/page";
import Snake from "./app/games/snake/page";
import SpaceInvaders from "./app/games/space-invaders/page";
import SubwaySurfers from "./app/games/subway-surfers/page";
import Tennis from "./app/games/tennis/page";
import Tetris from "./app/games/tetris/page";
import TicTacToe from "./app/games/tic-tac-toe/page";
import VampireSurvivors from "./app/games/vampire-survivors/page";

type GameRoute = { slug: string; title: string; element: React.ReactNode };

const GAME_ROUTES: GameRoute[] = [
  { slug: "tic-tac-toe", title: "Tic Tac Toe", element: <TicTacToe /> },
  { slug: "snake", title: "Snake", element: <Snake /> },
  { slug: "flappy", title: "Flappy", element: <Flappy /> },
  { slug: "dino", title: "Dino", element: <Dino /> },
  { slug: "duck-hunt", title: "Duck Hunt", element: <DuckHunt /> },
  { slug: "duel", title: "Duel", element: <Duel /> },
  { slug: "geometry-dash", title: "Geometry Dash", element: <GeometryDash /> },
  { slug: "ball-fall", title: "Ball Fall", element: <BallFall /> },
  { slug: "subway-surfers", title: "Subway Surfers", element: <SubwaySurfers /> },
  { slug: "fruit-stab", title: "Fruit Stab", element: <FruitStab /> },
  { slug: "drift-boss", title: "Drift Boss", element: <DriftBoss /> },
  { slug: "flappy-dunk", title: "Flappy Dunk", element: <FlappyDunk /> },
  { slug: "road-fighter", title: "Road Fighter", element: <RoadFighter /> },
  { slug: "jump-up", title: "Jump Up", element: <JumpUp /> },
  { slug: "space-invaders", title: "Space Invaders", element: <SpaceInvaders /> },
  { slug: "cats-organized-neatly", title: "Cats Organized Neatly", element: <Cats /> },
  { slug: "flow-free", title: "Flow Free", element: <FlowFree /> },
  { slug: "tetris", title: "Tetris", element: <Tetris /> },
  { slug: "vampire-survivors", title: "Vampire Survivors", element: <VampireSurvivors /> },
  { slug: "tennis", title: "Tennis", element: <Tennis /> },
  { slug: "pacman", title: "Pacman", element: <Pacman /> },
];

const TITLES: Record<string, string> = Object.fromEntries(
  GAME_ROUTES.map((g) => [`/games/${g.slug}`, `${g.title} · GetInstantPlay`]),
);

function TitleSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] ?? "GetInstantPlay";
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <TitleSync />
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="games" element={<GamesLayout />}>
            {GAME_ROUTES.map((g) => (
              <Route key={g.slug} path={g.slug} element={g.element} />
            ))}
          </Route>
        </Route>
      </Routes>
    </>
  );
}
