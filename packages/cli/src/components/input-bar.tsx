import type { KeyBinding } from '@opentui/core';
import { EmptyBorder } from './border';
import { StatusBar } from './status-bar';
import { CommandMenu } from './command-menu';
import type { Command } from './command-menu/types';
import { useRenderer } from '@opentui/react';
import { TextareaRenderable } from '@opentui/core';
import { useCommandMenu } from './command-menu/use-command-menu';
import { useCallback, useEffect, useRef } from 'react';

type Props = {
  onSubmit: (value: string) => void;
  disabled?: boolean;
};

export const TEXTAREA_KEY_BINDINGS: KeyBinding[] = [
  { name: 'return', action: 'submit' },
  { name: 'enter', action: 'submit' },
  { name: 'return', shift: true, action: 'newline' },
  { name: 'enter', shift: true, action: 'newline' },
];

export function InputBar({ onSubmit, disabled = false }: Props) {
  const textareaRef = useRef<TextareaRenderable>(null);
  const onSubmitRef = useRef<() => void>(() => {});
  const renderer = useRenderer();

  const {
    showCommandMenu,
    commandQuery,
    selectedIndex,
    scrollRef,
    handleContentChange,
    resolveCommand,
    setSelectedIndex,
  } = useCommandMenu();

  const handleTextareaContentChange = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const text = textarea.plainText;

    handleContentChange(textarea.plainText);
    // syncMentionMenu(text, textarea.cursorOffset);
  }, [handleContentChange]);

  const handleSubmit = useCallback(() => {
    if (disabled) return;

    const textarea = textareaRef.current;
    if (!textarea) return;

    const text = textarea.plainText.trim();
    if (text.length === 0) return;

    onSubmit(text);
    textarea.setText('');
  }, [disabled, onSubmit]);

  const handleCommand = useCallback(
    (command: Command | undefined) => {
      const textarea = textareaRef.current;
      if (!textarea || !command) return;

      textarea.setText('');

      if (command.action) {
        command.action({
          exit: () => renderer.destroy(),
          // toast,
          // dialog,
          // navigate,
          // mode,
          // setMode,
          // setModel,
        });
      } else {
        textarea.insertText(command.value + ' ');
      }
    },
    // [renderer, toast, dialog, navigate, mode, setMode, setModel],
    [renderer],
  );

  const handleCommandExecute = useCallback(
    (index: number) => {
      const command = resolveCommand(index);
      handleCommand(command);
    },
    [resolveCommand, handleCommand],
  );

  // Wire up textarea submit handler once so it always reads the latest state.
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.onSubmit = () => {
      onSubmitRef.current();
    };
  }, []);

  onSubmitRef.current = () => {
    if (disabled) return;

    if (showCommandMenu) {
      const command = resolveCommand(selectedIndex);
      handleCommand(command);
      return;
    }

    // if (showMentionMenu) {
    //   const candidate = mentionCandidates[mentionSelectedIndex];
    //   if (candidate) {
    //     handleMentionExecute(mentionSelectedIndex);
    //     return;
    //   }
    // }

    handleSubmit();
  };

  return (
    <box width="100%" alignItems="center">
      <box
        border={['left']}
        borderColor="cyan"
        customBorderChars={{
          ...EmptyBorder,
          vertical: '┃',
          bottomLeft: '╹',
        }}
      >
        {true && (
          <box
            position="absolute"
            bottom="100%"
            left={0}
            width="100%"
            backgroundColor={'black'}
            zIndex={10}
          >
            <CommandMenu
              query={''}
              selectedIndex={selectedIndex}
              scrollRef={scrollRef}
              onSelect={setSelectedIndex}
              onExecute={handleCommandExecute}
            />
          </box>
        )}

        <box
          width="100%"
          position="relative"
          justifyContent="center"
          paddingX={2}
          paddingY={1}
          backgroundColor="#1A1A24"
          gap={1}
        >
          <textarea
            focused={!disabled}
            placeholder="Ask anything ... kjankjnkajnzkjnazkjcnkjaznckjnazckjnazkcjnakzjc"
            keyBindings={TEXTAREA_KEY_BINDINGS}
            onContentChange={handleTextareaContentChange}
            ref={textareaRef}
          />
          <StatusBar />
        </box>
      </box>
    </box>
  );
}
