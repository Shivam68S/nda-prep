import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";

import { GOOGLE_CLIENT_ID } from "./config/google";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import DefencePreparation from "./pages/DefencePreparation";
import NDA from "./pages/NDA";
import CDS from "./pages/CDS";
import MockTest from "./pages/MockTest";
import Login from "./pages/Login";
import Mathematics from "./pages/Mathematics";
import CDSMathematics from "./pages/CDSMathematics";
import CDSEnglish from "./pages/CDSEnglish"
import CDSGK from "./pages/CDSGK"
import CDSMockTest from "./pages/CDSMockTest"
import CDSEnglishMockTest from "./pages/CDSEnglishMockTest";
import CDSSSB from "./pages/CDSSSB"
import Gat from "./pages/Gat";
import NDAMathPractice from "./pages/NDAMathPractice";
import NDAMathPYQ from "./pages/NDAMathPYQ";
import NDAMathYoutube from "./pages/NDAMathYoutube";
import VideoLectures from "./pages/VideoLectures";
import NDAGATPractice from "./pages/NDAGATPractice";
import NDAGatPYQ from "./pages/NDAGatPYQ";
import NDAGATYoutube from "./pages/NDAGATYoutube";
import MockTestSelect from "./pages/MockTestSelect";
import NDAMathsMockTest from "./pages/NDAMathsMockTest";
import NDAGATMockTest from "./pages/NDAGATMockTest";
import ReferenceBooks from "./pages/referencebooks";
import SSBGuide from "./pages/SSBGuide";
import TAT from "./pages/TAT";
import TATPractice from "./pages/TATPractice";
import TATYoutube from "./pages/TATYoutube";
import OIR from "./pages/OIR";
import PPDT from "./pages/PPDT";
import WAT from "./pages/WAT";
import SRT from "./pages/SRT";
import SD from "./pages/SD";
import Interview from "./pages/Interview";
import GTO from "./pages/GTO";
import NDASelect from "./pages/NDASelect";
import NDAMockTestPage from "./pages/NDAMockTestPage";
import NDAWrittenGuide from "./pages/NDAWrittenGuide";
import OIRYoutube from "./pages/OIRYoutube";
import WATYoutube from "./pages/WATYoutube";
import SRTYoutube from "./pages/SRTYoutube";
import GTOYoutube from "./pages/GTOYoutube";
import InterviewYoutube from "./pages/InterviewYoutube";
import PPDTYoutube from "./pages/PPDTYoutube";
import SDYoutube from "./pages/SDYoutube";
import PYQs from "./pages/PYQs";
import NDAPYQs from "./pages/NDAPYQs";
import BoardPreparation from "./pages/boardprep";
import Class10 from "./pages/Class10";
import Class12 from "./pages/Class12";
import JeeNeetPrep from "./pages/JeeNeetPrep";
import JeePrep from "./pages/JeePrep";
import NeetPrep from "./pages/NeetPrep";
import CDSMathsMock from "./pages/CDSMathsMock";
import BookReference from "./pages/BookReference";
import CDSGKMockTest from "./pages/CDSGKMockTest";
import CDSSubjects from "./pages/CDSSubjects";
import CDSMathPractice from "./pages/CDSMathPractice";
import CDSMathPYQ from "./pages/CDSMathPYQ";
import CDSMathYoutube from "./pages/CDSMathYoutube";
import CDSenglishPYQs from "./pages/CDSenglishPYQs";
import CDSengYoutube from "./pages/CDSengYoutube";
import CDSGKPYQs from "./pages/CDSGKPYQs";
import CDSgkYoutube from "./pages/CDSgkYoutube";
import CDSengpractice from "./pages/CDSengpract";
import CDSSelect from "./pages/CDSSelect";
import CDSGKpractice from "./pages/CDSGKpractice";
import SSBBriefing from "./pages/SSBBriefing";
import WATPractice from "./pages/WATPractice";
import SRTPractice from "./pages/SRTPractice";
import SDPractice from "./pages/SDPractice";
import GTOPractice from "./pages/GTOPractice";
import OIRPractice from "./pages/OIRPractice";
import InterviewPractice from "./pages/InterviewPractice";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

// Helper wrapper — keeps JSX concise
function P({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}

function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
    <AuthProvider>
      <ScrollToTop />
      <Navbar />
      <Routes>
        {/* Login — public, no protection */}
        <Route path="/login" element={<Login />} />

        {/* All other routes are protected */}
        <Route path="/" element={<Home />} />
        <Route path="/nda" element={<P><NDA /></P>} />
        <Route path="/cds" element={<P><CDS /></P>} />
        <Route path="/mocktest" element={<P><MockTest /></P>} />
        <Route path="/mock-test" element={<P><MockTest /></P>} />
        <Route path="/nda/mathematics" element={<P><Mathematics /></P>} />
        <Route path="/nda/gat" element={<P><Gat /></P>} />
        <Route path="/cds/mathematics" element={<P><CDSMathematics /></P>} />
        <Route path="/cds-mock-maths" element={<P><CDSMathsMock /></P>} />
        <Route path="/nda/mathematics/practice" element={<P><NDAMathPractice /></P>} />
        <Route path="/nda/mathematics/pyq" element={<P><NDAMathPYQ /></P>} />
        <Route path="/nda/mathematics/videos" element={<P><NDAMathYoutube /></P>} />
        <Route path="/VideoLectures" element={<P><VideoLectures /></P>} />
        <Route path="/videos" element={<P><VideoLectures /></P>} />
        <Route path="/nda/gat/practice" element={<P><NDAGATPractice /></P>} />
        <Route path="/nda/gat/pyqs" element={<P><NDAGatPYQ /></P>} />
        <Route path="/nda/gat/videos" element={<P><NDAGATYoutube /></P>} />
        <Route path="/nda/mocktest1" element={<P><MockTestSelect /></P>} />
        <Route path="/nda/mocktest1/maths" element={<P><NDAMathsMockTest /></P>} />
        <Route path="/nda/mocktest/gat" element={<P><NDAGATMockTest /></P>} />
        <Route path="/nda/reference-books" element={<P><ReferenceBooks /></P>} />
        <Route path="/nda/ssb-guide" element={<P><SSBGuide /></P>} />
        <Route path="/ssb/tat" element={<P><TAT /></P>} />
        <Route path="/ssb/wat" element={<P><WAT /></P>} />
        <Route path="/ssb/srt" element={<P><SRT /></P>} />
        <Route path="/ssb/sd" element={<P><SD /></P>} />
        <Route path="/ssb/interview" element={<P><Interview /></P>} />
        <Route path="/ssb/gto" element={<P><GTO /></P>} />
        <Route path="/ssb/oir" element={<P><OIR /></P>} />
        <Route path="/ssb/ppdt" element={<P><PPDT /></P>} />
        <Route path="/ssb/tat/practice" element={<P><TATPractice /></P>} />
        <Route path="/ssb/wat/practice" element={<P><WATPractice /></P>} />
        <Route path="/ssb/srt/practice" element={<P><SRTPractice /></P>} />
        <Route path="/ssb/sd/practice" element={<P><SDPractice /></P>} />
        <Route path="/ssb/gto/practice" element={<P><GTOPractice /></P>} />
        <Route path="/ssb/oir/practice" element={<P><OIRPractice /></P>} />
        <Route path="/ssb/interview/practice" element={<P><InterviewPractice /></P>} />
        <Route path="/ssb/tat/youtube" element={<P><TATYoutube /></P>} />
        <Route path="/nda/video-lectures" element={<P><NDASelect /></P>} />
        <Route path="/nda/written-guide" element={<P><NDAWrittenGuide /></P>} />
        <Route path="/ssb/oir/youtube" element={<P><OIRYoutube /></P>} />
        <Route path="/ssb/wat/youtube" element={<P><WATYoutube /></P>} />
        <Route path="/ssb/srt/youtube" element={<P><SRTYoutube /></P>} />
        <Route path="/ssb/gto/youtube" element={<P><GTOYoutube /></P>} />
        <Route path="/ssb/interview/youtube" element={<P><InterviewYoutube /></P>} />
        <Route path="/ssb/ppdt/youtube" element={<P><PPDTYoutube /></P>} />
        <Route path="/ssb/sd/youtube" element={<P><SDYoutube /></P>} />
        <Route path="/pyqs" element={<P><PYQs /></P>} />
        <Route path="/nda-pyqs" element={<P><NDAPYQs /></P>} />
        <Route path="/defence" element={<P><DefencePreparation /></P>} />
        <Route path="/board-preparation" element={<P><BoardPreparation /></P>} />
        <Route path="/class10" element={<P><Class10 /></P>} />
        <Route path="/class12" element={<P><Class12 /></P>} />
        <Route path="/neetjee" element={<P><JeeNeetPrep /></P>} />
        <Route path="/jee-prep" element={<P><JeePrep /></P>} />
        <Route path="/neet-prep" element={<P><NeetPrep /></P>} />
        <Route path="/cds/english" element={<P><CDSEnglish /></P>} />
        <Route path="/cds/gk" element={<P><CDSGK /></P>} />
        <Route path="/cds/mocktest" element={<P><CDSMockTest /></P>} />
        <Route path="/cds-mock-english" element={<P><CDSEnglishMockTest /></P>} />
        <Route path="/cds/ssb" element={<P><CDSSSB /></P>} />
        <Route path="/book-reference" element={<P><BookReference /></P>} />
        <Route path="/cds/gk/mocktest" element={<P><CDSGKMockTest /></P>} />
        <Route path="/cds-pyqs" element={<P><CDSSubjects /></P>} />
        <Route path="/cds/mathematics/practice" element={<P><CDSMathPractice /></P>} />
        <Route path="/cds/mathematics/pyqs" element={<P><CDSMathPYQ /></P>} />
        <Route path="/cds/mathematics/videos" element={<P><CDSMathYoutube /></P>} />
        <Route path="/cds/english/pyqs" element={<P><CDSenglishPYQs /></P>} />
        <Route path="/cds/english/videos" element={<P><CDSengYoutube /></P>} />
        <Route path="/cds/gk/pyqs" element={<P><CDSGKPYQs /></P>} />
        <Route path="/cds/gk/videos" element={<P><CDSgkYoutube /></P>} />
        <Route path="/cds/english/practice" element={<P><CDSengpractice /></P>} />
        <Route path="/cds/select" element={<P><CDSSelect /></P>} />
        <Route path="/cds/gk/practice" element={<P><CDSGKpractice /></P>} />
        <Route path="/ssb-briefing" element={<P><SSBBriefing /></P>} />
      </Routes>
    </AuthProvider>
    </GoogleOAuthProvider>
  );
}

export default App;