import { useRef, useMemo, useState } from 'react'
import "./App.css"
import Editor from "@monaco-editor/react";
import { MonacoBinding } from 'y-monaco'
import * as Y from 'yjs'
import { SocketIOProvider } from 'y-socket.io'



const App = () => {
  const [username, setUsername] = useState(()=>{
    return new URLSearchParams(window.location.search).get("username")
  });
  const editorRef = useRef(null);

  const ydoc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => ydoc.getText("editor"), [ydoc]);

  const handleMount = (editor) => {
    editorRef.current = editor
    const provider = new SocketIOProvider("http://localhost:3000", "room1", ydoc, {
      autoConnect: true
    })

    const binding = new MonacoBinding(
      yText,
      editorRef.current.getModel(),
      new Set([editorRef.current]),
      provider.awareness
    );
  }

  const handleJoin = (e) => {
    e.preventDefault();
    setUsername(e.target.username.value)
    window.history.pushState({}, "", "?username=" + e.target.username.value)

  }

  if (!username) {
    return (
      <main className='h-screen w-full bg-gray-950 flex gap-4 p-3 items-center justify-center'>
        <form onSubmit={handleJoin} className='flex flex-col gap-4'>
          <input type="text"
            placeholder='Enter your username'
            className='p-2 rounded-lg bg-gray-800 text-white'
            name='username'
          />
          <button
            type='submit'
            className='p-2 rounded-lg bg-gray-800 text-white'>
            Join
          </button>
        </form>

      </main>
    )
  }

  return (
    <main
      className='h-screen w-full bg-gray-950 flex gap-4 p-3'
    >
      <aside className='h-full w-1/4 bg-amber-50 rounded-lg'>
      </aside>
      <section className='w-3/4 bg-neutral-800 rounded-lg'>
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue="// write your code here"
          theme="vs-dark"
          onMount={handleMount}
        />
      </section>
    </main>
  )
}

export default App