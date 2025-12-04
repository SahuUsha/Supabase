
import Auth from './Components/auth'
import Taskmanager from './Components/taskmanager'
import { useState,useEffect, } from 'react'
import { supabase } from './supabase-client';

function App() {

  const [session, setSession]= useState<any>(null);

  const fetchSession= async()=>{
    
    const currentSession = await supabase.auth.getSession()
    console.log("Current session:", currentSession);
    setSession(currentSession.data.session);

  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  useEffect(()=>{
      fetchSession();

       const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };

  },[])
 

  return (
     <>
      {session ? (
        <>
          <button onClick={logout}> Log Out</button>
          <Taskmanager session={session} />
        </>
      ) : (
        <Auth />
      )}
    </>
  )
}

export default App
