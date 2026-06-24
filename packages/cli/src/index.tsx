import { createCliRenderer, TextAttributes } from '@opentui/core';
import { createRoot } from '@opentui/react';
import { Header } from './components/header';
import { StatusBar } from './components/status-bar';
import { InputBar } from './components/input-bar';

function App() {
  return (
    <box
      alignItems="center"
      justifyContent="center"
      backgroundColor="#0D0D12"
      width="100%"
    >
      <Header />
      <box width="100%" maxWidth={80} paddingX={2} paddingY={1}>
        <InputBar onSubmit={(value) => {}} />
      </box>
    </box>
  );
}

const renderer = await createCliRenderer({
  targetFps: 60,
  exitOnCtrlC: false,
});
createRoot(renderer).render(<App />);
