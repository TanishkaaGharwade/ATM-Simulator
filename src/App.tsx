import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, Fingerprint } from 'lucide-react';

const playBeep = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch (e) {
    // Ignore audio errors
  }
};

export default function App() {
  const [step, setStep] = useState(1);
  const [pin, setPin] = useState('');
  const [amount, setAmount] = useState('');
  const [pinAttempts, setPinAttempts] = useState(0);
  const [balance, setBalance] = useState(5000);
  const [error, setError] = useState('');
  const [isCardInserted, setIsCardInserted] = useState(false);
  const [isCashTaken, setIsCashTaken] = useState(true);
  const [isCardEjecting, setIsCardEjecting] = useState(false);
  const [isUpiFlow, setIsUpiFlow] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      containerRef.current.style.transform = 'scale(1)';
      const rect = containerRef.current.getBoundingClientRect();
      const padding = 16; // To leave some space around
      
      const widthScale = (window.innerWidth - padding) / rect.width;
      const heightScale = (window.innerHeight - padding) / rect.height;
      
      const newScale = Math.min(1, widthScale, heightScale);
      containerRef.current.style.transform = `scale(${newScale})`;
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const correctPin = '1234';

  const playInteract = () => playBeep();

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (step === 10) {
      timeoutId = setTimeout(() => {
        setStep(101);
      }, 3000);
    } else if (step === 101) {
      timeoutId = setTimeout(() => {
        setStep(102);
      }, 3000);
    } else if (step === 102) {
      timeoutId = setTimeout(() => {
        setStep(4);
      }, 3000);
    } else if (step === 111) {
      timeoutId = setTimeout(() => {
        setStep(112);
      }, 3000);
    } else if (step === 112) {
      timeoutId = setTimeout(() => {
        setStep(113);
      }, 3000);
    } else if (step === 113) {
      timeoutId = setTimeout(() => {
        setStep(3);
      }, 3000);
    } else if (step === 12) {
      timeoutId = setTimeout(() => {
        setStep(120);
      }, 3000);
    } else if (step === 120) {
      timeoutId = setTimeout(() => {
        setStep(121);
      }, 3000);
    } else if (step === 121) {
      timeoutId = setTimeout(() => {
        setStep(122);
      }, 3000);
    } else if (step === 122) {
      timeoutId = setTimeout(() => {
        setStep(123);
      }, 3000);
    } else if (step === 123) {
      timeoutId = setTimeout(() => {
        setStep(124);
      }, 3000);
    } else if (step === 124) {
      timeoutId = setTimeout(() => {
        setStep(125);
      }, 3000);
    } else if (step === 125) {
      timeoutId = setTimeout(() => {
        setStep(126);
      }, 3000);
    } else if (step === 126) {
      timeoutId = setTimeout(() => {
        setAmount('500');
        setBalance(b => b - 500);
        setIsCashTaken(false);
        setStep(5);
        setTimeout(() => {
          setStep(6);
        }, 3000);
      }, 3000);
    }
    return () => clearTimeout(timeoutId);
  }, [step]);

  const handleTakeCash = () => {
    if (!isCashTaken) {
      playInteract();
      setIsCashTaken(true);
      setTimeout(() => {
         if (isCardInserted) {
           setIsCardEjecting(true);
           setStep(13);
         } else {
           setStep(14);
           setTimeout(resetATM, 3000);
         }
      }, 3000);
    }
  };

  const handleTakeCard = () => {
    playInteract();
    setIsCardEjecting(false);
    resetATM();
  };

  const ejectCardAndReset = () => {
    if (isCardInserted && !isCardEjecting) {
      setStep(13);
      setIsCardEjecting(true);
    } else {
      resetATM();
    }
  };

  const nextStep = (n: number) => {
    setError('');
    setStep(n);
  };

  const handleInsertCardSequence = () => {
    if (step !== 1 || isCardInserted) return;
    setStep(15);
    setTimeout(() => {
      playInteract();
      setIsCardInserted(true);
      setTimeout(() => nextStep(2), 1000);
    }, 1500);
  };

  const pressKey = (num: string) => {
    playInteract();
    setError('');
    if (step === 2) {
      if (pin.length < 4) setPin((p) => p + num);
    } else if (step === 4) {
      if (amount.length < 5) setAmount((a) => a + num);
    }
  };

  const pressClear = () => {
    playInteract();
    setError('');
    if (step === 2) setPin(p => p.slice(0, -1));
    if (step === 4) setAmount(a => a.slice(0, -1));
  };

  const pressClearAll = () => {
    playInteract();
    setError('');
    if (step === 2) setPin('');
    if (step === 4) setAmount('');
  };

  const resetATM = () => {
    setStep(1);
    setPin('');
    setAmount('');
    setPinAttempts(0);
    setError('');
    setIsCardInserted(false);
    setIsCashTaken(true);
    setIsCardEjecting(false);
    setIsUpiFlow(false);
  };

  const pressCancel = () => {
    playInteract();
    ejectCardAndReset();
  };

  const pressEnter = () => {
    playInteract();
    setError('');
    if (step === 2) {
      if (pin === correctPin) {
        nextStep(3);
        setPin('');
      } else {
        const newAttempts = pinAttempts + 1;
        setPinAttempts(newAttempts);
        setPin('');
        if (newAttempts >= 3) {
          setError('CARD BLOCKED. TOO MANY ATTEMPTS.');
          setTimeout(ejectCardAndReset, 3000);
        } else {
          setError(`WRONG PIN. ${3 - newAttempts} ATTEMPTS LEFT.`);
        }
      }
    } else if (step === 4) {
      const amt = parseInt(amount);
      if (isNaN(amt) || amt <= 0) {
        setError('INVALID AMOUNT');
        setAmount('');
      } else if (amt > balance) {
        setError('INSUFFICIENT BALANCE');
        setAmount('');
      } else if (amt % 100 !== 0) {
        setError('Multiples of ₹100, ₹200, ₹500, ₹2000 only');
        setAmount('');
      } else {
        if (!isUpiFlow) setIsCashTaken(false);
        setBalance((b) => b - amt);
        nextStep(5);
        setTimeout(() => {
          nextStep(6);
          if (isUpiFlow) {
            setTimeout(ejectCardAndReset, 3000);
          }
        }, 3000);
      }
    }
  };

  const handleSideBtn = (btnId: string) => {
    playInteract();
    if (step === 1) {
      if (btnId === 'L2') handleInsertCardSequence();
      if (btnId === 'R2') { setIsUpiFlow(true); nextStep(10); } // UPI
      if (btnId === 'L3') nextStep(11); // Biometric
    }
    if (step === 3) {
      if (btnId === 'L1') nextStep(7); // Balance
      if (btnId === 'R1') { setIsUpiFlow(false); nextStep(4); } // Withdraw
      if (btnId === 'L2') nextStep(8); // Mini Statement
      if (btnId === 'R3') nextStep(12); // Voice
      if (btnId === 'R4') pressCancel();
    }
    if ([4, 7, 8, 10, 101, 102, 11, 111, 112, 113, 12, 120, 121, 122, 123, 124, 125, 126].includes(step) && btnId === 'R4') {
      setIsUpiFlow(false);
      if ([11, 111, 112, 113].includes(step)) {
        resetATM();
      } else {
        nextStep(3);
      }
    }
  };

  const isEnabledLeft = (btn: string) => {
    if (step === 1 && (btn === 'L2' || btn === 'L3')) return true;
    if (step === 3 && (btn === 'L1' || btn === 'L2')) return true;
    return false;
  };

  const isEnabledRight = (btn: string) => {
    if (step === 1 && btn === 'R2') return true;
    if (step === 3 && (btn === 'R1' || btn === 'R3' || btn === 'R4')) return true;
    if ([4, 7, 8, 10, 101, 102, 11, 111, 112, 113, 12, 120, 121, 122, 123, 124, 125, 126, 15].includes(step) && btn === 'R4') return true;
    return false;
  };

    const SidebarActionLeft = ({ text, subtext }: { text: string, subtext?: string }) => (
    <div className="flex items-center group-hover:text-white transition-colors duration-200 justify-between w-[140px] w-[180px]">
      <div className="text-2xl flex items-center justify-start w-5 text-text-primary">◀</div>
      <div className="flex flex-col text-left flex-1 ml-1 ml-3">
         <span className="text-lg tracking-wide text-white uppercase font-bold">{text}</span>
         {subtext && <span className="text-base opacity-90 text-text-primary tracking-wide mt-0.5">{subtext}</span>}
      </div>
    </div>
  );

    const SidebarActionRight = ({ text, subtext, isCancel = false }: { text: string, subtext?: string, isCancel?: boolean }) => (
    <div className="flex items-center group-hover:text-white transition-colors duration-200 justify-between w-[140px] w-[180px]">
      <div className={`flex flex-col text-left flex-1 pl-2 pl-4 ${isCancel ? 'text-[#ff4757]' : 'text-white'}`}>
         <span className="text-lg tracking-wide uppercase font-bold">{text}</span>
         {subtext && <span className={`text-base opacity-90 tracking-wide mt-0.5 ${isCancel ? '' : 'text-text-primary'}`}>{subtext}</span>}
      </div>
      <div className={`text-2xl flex items-center justify-end w-5 mr-1 mr-0 ${isCancel ? 'text-[#ff4757]' : 'text-text-primary'}`}>▶</div>
    </div>
  );

  const renderScreenState = () => {
    switch (step) {
      case 1:
        return (
          <div className="w-full h-full relative flex flex-col items-center justify-center">
            <div className="absolute -top-4 -top-6 flex flex-col items-center text-center z-0 w-full">
              <Building2 className="w-8 h-8 w-10 h-10 mb-2 mb-3 text-text-primary drop-shadow-[0_0_8px_rgba(0,255,204,0.5)] mx-auto" />
              <h2 className="text-3xl mb-1 tracking-[3px] font-bold text-white leading-none">
                BHARAT TRUST BANK
              </h2>
              <h3 className="text-[10px] text-sm mb-3 mb-4 tracking-[3px] opacity-90 text-text-primary leading-none">
                भारत ट्रस्ट बैंक
              </h3>
              <div className="w-16 h-0.5 bg-text-primary/30 my-2 mx-auto"></div>
              <p className="text-xl font-bold text-white mb-0.5 uppercase tracking-widest mt-1">
                Select Login Method
              </p>
              <p className="text-sm md:text-base opacity-90 uppercase tracking-widest text-text-primary mt-1">
                लॉगिन विधि चुनें
              </p>
            </div>
            
            <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-[460px] py-6 px-2 px-3 flex flex-col justify-between pointer-events-none z-10 mt-[30px]">
               {/* Row 1: L1, R1 */}
               <div className="flex justify-between w-full h-[40px] items-center">
                 <div>{isEnabledLeft('L1') && <SidebarActionLeft text="N/A" />}</div>
                 <div>{isEnabledRight('R1') && <SidebarActionRight text="N/A" />}</div>
               </div>
               {/* Row 2: L2, R2 */}
               <div className="flex justify-between w-full h-[40px] items-center">
                 <div>{isEnabledLeft('L2') && <SidebarActionLeft text="Insert Card" subtext="कार्ड डालें" />}</div>
                 <div>{isEnabledRight('R2') && <SidebarActionRight text="UPI Cash" subtext="UPI निकासी" />}</div>
               </div>
               {/* Row 3: L3, R3 */}
               <div className="flex justify-between w-full h-[40px] items-center">
                 <div>{isEnabledLeft('L3') && <SidebarActionLeft text="Biometric" subtext="बायोमेट्रिक लॉगिन" />}</div>
                 <div>{isEnabledRight('R3') && <SidebarActionRight text="N/A" />}</div>
               </div>
               {/* Row 4: L4, R4 */}
               <div className="flex justify-between w-full h-[40px] items-center">
                 <div>{isEnabledLeft('L4') && <SidebarActionLeft text="N/A" />}</div>
                 <div>{isEnabledRight('R4') && <SidebarActionRight text="N/A" />}</div>
               </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="flex flex-col items-center w-full relative h-[460px] justify-center">
            <h2 className="text-3xl mb-2 uppercase tracking-[2px]">Enter PIN</h2>
            <p className="opacity-80 text-base">पिन दर्ज करें</p>
            <div className="text-[2.5rem] tracking-[15px] my-5 text-white h-12 flex items-center">
              {[0, 1, 2, 3].map((i) => (i < pin.length ? '*' : '_')).join('')}
            </div>
            {error ? (
              <p className="text-text-error text-base mt-2">{error}</p>
            ) : (
              <p className="text-text-error text-base mt-2 opacity-0">Placeholder</p>
            )}
            <p className="text-sm mt-8 opacity-80">(Default PIN: 1234)</p>
          </div>
        );
      case 3:
        return (
          <div className="w-full h-full relative flex flex-col items-center justify-center">
            <div className="absolute top-0 top-2 flex flex-col items-center text-center z-0 w-full">
              <h2 className="text-2xl mb-0.5 uppercase tracking-[2px] font-bold text-white leading-none">Select Option</h2>
              <p className="text-[10px] opacity-90 tracking-[2px] text-text-primary leading-none mt-1 mb-1.5">विकल्प चुनें</p>
              <div className="w-12 h-0.5 bg-text-primary/30"></div>
            </div>
            
            <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-[460px] py-6 px-2 px-3 flex flex-col justify-between pointer-events-none z-10 mt-[30px]">
               {/* Row 1: L1, R1 */}
               <div className="flex justify-between w-full h-[40px] items-center">
                 <div>{isEnabledLeft('L1') && <SidebarActionLeft text="Balance" subtext="शेष राशि" />}</div>
                 <div>{isEnabledRight('R1') && <SidebarActionRight text="Withdraw" subtext="नकद निकासी" />}</div>
               </div>
               {/* Row 2: L2, R2 */}
               <div className="flex justify-between w-full h-[40px] items-center">
                 <div>{isEnabledLeft('L2') && <SidebarActionLeft text="Mini Statement" subtext="मिनी स्टेटमेंट" />}</div>
                 <div>{isEnabledRight('R2') && <SidebarActionRight text="UPI Cash" subtext="UPI निकासी" />}</div>
               </div>
               {/* Row 3: L3, R3 */}
               <div className="flex justify-between w-full h-[40px] items-center">
                 <div>{isEnabledLeft('L3') && <SidebarActionLeft text="N/A" />}</div>
                 <div>{isEnabledRight('R3') && <SidebarActionRight text="Voice Assist" subtext="आवाज़ सहायता" />}</div>
               </div>
               {/* Row 4: L4, R4 */}
               <div className="flex justify-between w-full h-[40px] items-center">
                 <div>{isEnabledLeft('L4') && <SidebarActionLeft text="N/A" />}</div>
                 <div>{isEnabledRight('R4') && <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />}</div>
               </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="flex flex-col items-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-1 uppercase tracking-[2px] text-center">Amount</h2>
            <p className="opacity-80 text-base mb-4">राशि दर्ज करें</p>
            <div className="text-5xl my-4 border-b-2 border-text-primary px-8 pb-3 text-text-primary bg-[#00ffcc]/5 rounded-t">
              ₹ <span id="amount-val">{amount || '0'}</span>
            </div>
            {error ? (
              <p className="text-text-error text-base mt-2">{error}</p>
            ) : (
              <p className="text-text-error text-base mt-2 opacity-0">Placeholder</p>
            )}
            <p className="text-sm mt-6 opacity-80 text-center">
              Notes available: ₹100, ₹200, ₹500
            </p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Back" subtext="पीछे" isCancel />
            </div>
          </div>
        );
      case 5:
        return (
          <div className="flex flex-col items-center text-center">
            <h2 className="text-2xl mb-4 uppercase tracking-[2px]">Processing</h2>
            {isCardInserted ? (
              <>
                <p className="opacity-80 mb-2">Please do not remove your card</p>
                <p className="opacity-80">कृपया अपना कार्ड न निकालें</p>
              </>
            ) : (
              <>
                <p className="opacity-80 mb-2">Please wait...</p>
                <p className="opacity-80">कृपया प्रतीक्षा करें</p>
              </>
            )}
            <div className="mt-8 w-[50px] h-[50px] border-[5px] border-white/10 border-t-text-primary rounded-full animate-spin"></div>
          </div>
        );
      case 6:
        return (
          <div className="flex flex-col items-center text-center h-[460px] justify-center">
            <h2 className="text-2xl mb-1 uppercase tracking-[2px] text-[#2ecc71]">
              Transaction Successful
            </h2>
            <p className="opacity-80 text-sm mb-2 text-[#2ecc71]">लेन-देन सफल रहा</p>
            {isUpiFlow ? (
              <h1 className="my-2 text-3xl font-bold tracking-[2px] text-[#2ecc71] animate-[pulse_1s_infinite]">
                FUNDS SENT TO MOBILE
              </h1>
            ) : (
              <h1 className="my-2 text-3xl md:text-4xl font-bold tracking-[2px] text-[#2ecc71] animate-[pulse_1s_infinite]">
                PLEASE COLLECT CASH
              </h1>
            )}
            <div className="bg-[#1a1a1a] p-4 rounded-lg border border-[#333] my-2 w-full max-w-[250px] shadow-inner">
              <p className="text-[0.65rem] opacity-80 mb-1 uppercase tracking-wider">Available Balance</p>
              <p className="text-2xl font-mono text-white">₹{balance.toFixed(2)}</p>
            </div>
            {!isCashTaken && !isUpiFlow && (
               <>
                 <p className="text-sm text-[#f1c40f] mt-4 uppercase animate-pulse tracking-widest">Collect cash below ↓</p>
                 <p className="text-[10px] text-[#f1c40f] uppercase tracking-widest">नीचे से नकद प्राप्त करें ↓</p>
               </>
            )}
            {isUpiFlow && (
               <p className="text-sm text-[#2ecc71] mt-4 uppercase animate-pulse tracking-widest">Check your UPI app</p>
            )}
          </div>
        );
      case 7:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-2 uppercase tracking-[2px]">Available Balance</h2>
            <p className="opacity-80 text-base mb-6">उपलब्ध शेष राशि</p>
            
            <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333] w-full max-w-[280px] shadow-inner mb-6">
              <p className="text-4xl font-mono text-white">₹{balance.toFixed(2)}</p>
            </div>
            
            <p className="text-[10px] uppercase tracking-widest text-[#2ecc71] opacity-80 mt-2">Please press back / कृपया पीछे जाएँ</p>
            
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Back" subtext="पीछे जाएँ" isCancel />
            </div>
          </div>
        );
      case 8:
        return (
          <div className="flex flex-col items-center w-full relative h-[460px] justify-start py-8">
            <h2 className="text-2xl mb-1 uppercase tracking-[2px]">Mini Statement</h2>
            <div className="bg-white/5 border border-white/10 w-full mt-4 p-4 rounded text-left font-mono text-sm max-h-[160px] overflow-y-auto">
              <div className="flex justify-between border-b border-white/20 pb-2 mb-2 font-bold">
                <span>Date</span>
                <span>Type</span>
                <span>Amount</span>
              </div>
              <div className="flex justify-between mb-2"><span>17/04</span><span className="text-[#2ecc71]">CR</span><span>₹15000</span></div>
              <div className="flex justify-between mb-2"><span>15/04</span><span className="text-[#e74c3c]">DR</span><span>₹2000</span></div>
              <div className="flex justify-between mb-2"><span>12/04</span><span className="text-[#e74c3c]">DR</span><span>₹500</span></div>
              <div className="flex justify-between mb-2"><span>10/04</span><span className="text-[#e74c3c]">DR</span><span>₹8000</span></div>
            </div>
            
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Back" subtext="पीछे" isCancel />
            </div>
          </div>
        );
      case 10:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-4 uppercase tracking-[2px] text-[#00d4ff]">UPI Checkout</h2>
            <p className="opacity-80 text-base mb-4">स्कैन करके नकद निकालें</p>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-2 rounded-lg mb-4 shadow-[0_0_15px_rgba(0,212,255,0.4)]">
               <div className="w-[100px] h-[100px] bg-[repeating-conic-gradient(#000_0_25%,#fff_0_50%)] bg-[length:10px_10px] border-4 border-white"></div>
            </motion.div>
            <p className="text-sm opacity-70 animate-pulse">Scan using your UPI app</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      case 101:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-8 uppercase tracking-[2px] text-[#00d4ff]">UPI Checkout</h2>
            <div className="text-[#00d4ff] animate-spin mb-6">
              <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            </div>
            <p className="text-base opacity-90 animate-pulse">Waiting for confirmation...</p>
            <p className="text-[10px] opacity-70 mt-2">पुष्टिकरण की प्रतीक्षा है</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      case 102:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-8 uppercase tracking-[2px] text-[#2ecc71]">UPI Verified</h2>
            <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="text-[#2ecc71] mb-6 bg-[#2ecc71]/10 p-5 rounded-full border border-[#2ecc71]/30">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </motion.div>
            <p className="text-lg opacity-90 font-bold tracking-wider text-[#2ecc71]">SUCCESSFUL</p>
            <p className="text-[10px] opacity-70 mt-2 text-[#2ecc71]">सफल</p>
          </div>
        );
      case 11:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-2 uppercase tracking-[2px] text-[#2ecc71]">Aadhaar Biometric</h2>
            <p className="opacity-80 text-base mb-6">Place your finger on the scanner<br/><span className="text-[10px] opacity-80">स्कैनर पर अपनी उंगली रखें</span></p>
            <button 
              onClick={() => { playInteract(); setStep(111); }}
              className="text-[#2ecc71] animate-pulse hover:scale-110 transition-transform cursor-pointer bg-[#2ecc71]/10 p-5 rounded-full border border-[#2ecc71]/30 shadow-[0_0_15px_rgba(46,204,113,0.3)]"
            >
              <Fingerprint className="w-[70px] h-[70px]" strokeWidth={1.5} />
            </button>
            <p className="text-[10px] uppercase opacity-70 mt-6 tracking-widest text-[#2ecc71]">Tap to scan <br/> स्कैन करने के लिए टैप करें</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      case 111:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-6 uppercase tracking-[2px] text-[#2ecc71]">Aadhaar Biometric</h2>
            <div className="relative mb-4">
              <div className="text-[#2ecc71] opacity-50 p-5 rounded-full bg-[#2ecc71]/5 border border-[#2ecc71]/10">
                <Fingerprint className="w-[70px] h-[70px]" strokeWidth={1.5} />
              </div>
              <motion.div 
                className="absolute top-0 left-0 w-full h-[5px] bg-[#00ffcc] shadow-[0_0_15px_#00ffcc]"
                animate={{ y: [0, 110, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <p className="text-base opacity-90 animate-pulse text-[#00ffcc]">Scanning...</p>
            <p className="text-[10px] opacity-70 mt-2 text-[#00ffcc]">स्कैन हो रहा है...</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      case 112:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-8 uppercase tracking-[2px] text-[#2ecc71]">Aadhaar Biometric</h2>
            <div className="text-[#2ecc71] animate-spin mb-6">
              <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            </div>
            <p className="text-base opacity-90 animate-pulse">Verifying with bank server...</p>
            <p className="text-[10px] opacity-70 mt-2">सत्यापित हो रहा है</p>
          </div>
        );
      case 113:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-4 uppercase tracking-[2px] text-[#2ecc71]">Authentication Successful</h2>
            <p className="text-[10px] mb-6 opacity-70 uppercase tracking-widest text-[#2ecc71]">प्रमाणीकरण सफल</p>
            <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="text-[#2ecc71] mb-6 bg-[#2ecc71]/10 p-5 rounded-full border border-[#2ecc71]/30">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </motion.div>
            <p className="text-lg opacity-90 font-bold tracking-wider text-[#2ecc71]">LOGIN COMPLETE</p>
            <p className="text-[10px] opacity-70 uppercase tracking-widest text-[#2ecc71]">लॉगिन पूरा हुआ</p>
          </div>
        );
      case 12:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-2 uppercase tracking-[2px] text-[#f1c40f]">Voice Assist</h2>
            <p className="opacity-80 text-base mb-10">बोलकर सहायता प्राप्त करें</p>
            <div className="flex space-x-2 items-center justify-center h-16">
              {[1, 2, 3, 4, 5].map((i) => (
                <div 
                  key={i} 
                  className="w-2 bg-[#f1c40f] rounded-full animate-[pulse_1s_ease-in-out_infinite]" 
                  style={{ height: `${20 + Math.random() * 40}px`, animationDelay: `${i * 0.15}s` }}
                ></div>
              ))}
            </div>
            <p className="text-sm opacity-70 mt-10 animate-pulse text-[#f1c40f]">Listening... / सुन रहा है...</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      case 120:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-2 uppercase tracking-[2px] text-[#f1c40f]">Voice Assist</h2>
            <p className="opacity-80 text-base mb-10">बोलकर सहायता प्राप्त करें</p>
            <div className="flex space-x-2 items-center justify-center h-16">
              {[1, 2, 3, 4, 5].map((i) => (
                <div 
                  key={i} 
                  className="w-2 bg-[#f1c40f] rounded-full animate-[pulse_1s_ease-in-out_infinite]" 
                  style={{ height: `${20 + Math.random() * 40}px`, animationDelay: `${i * 0.15}s` }}
                ></div>
              ))}
            </div>
            <p className="text-sm opacity-90 mt-10 text-[#f1c40f]">"I want to withdraw cash" / "मुझे पैसे निकालने हैं"</p>
            <p className="text-[10px] text-[#f1c40f] uppercase tracking-widest mt-4">Speak your transaction / अपना लेन-देन बोलें</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      case 121:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-6 uppercase tracking-[2px] text-[#f1c40f]">Voice Assist</h2>
            <div className="mt-8 w-[40px] h-[40px] border-[4px] border-white/10 border-t-[#f1c40f] rounded-full animate-spin"></div>
            <p className="text-base opacity-90 mt-8 text-[#f1c40f] animate-pulse">Processing command... / कमांड प्रोसेस हो रहा है...</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      case 122:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-6 uppercase tracking-[2px] text-[#2ecc71]">Command Heard</h2>
            <p className="text-[10px] mb-4 opacity-70 uppercase tracking-widest text-[#2ecc71]">कमांड सुना गया</p>
            <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="text-[#2ecc71] mb-6 bg-[#2ecc71]/10 p-5 rounded-full border border-[#2ecc71]/30">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 17l-5 5-5-5"/></svg>
            </motion.div>
            <p className="text-lg opacity-90 font-bold tracking-wider text-[#2ecc71]">WITHDRAW CASH</p>
            <p className="text-[10px] opacity-70 uppercase tracking-widest text-[#2ecc71]">नकद निकासी</p>
          </div>
        );
      case 123:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-2 uppercase tracking-[2px] text-[#f1c40f]">Amount?</h2>
            <p className="opacity-80 text-base mb-10">कृपया राशि बताएं</p>
            <div className="flex space-x-2 items-center justify-center h-16">
              {[1, 2, 3, 4, 5].map((i) => (
                <div 
                  key={i} 
                  className="w-2 bg-[#f1c40f] rounded-full animate-[pulse_1s_ease-in-out_infinite]" 
                  style={{ height: `${20 + Math.random() * 40}px`, animationDelay: `${i * 0.15}s` }}
                ></div>
              ))}
            </div>
            <p className="text-sm opacity-70 mt-10 animate-pulse text-[#f1c40f]">Listening... / सुन रहा है...</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      case 124:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-2 uppercase tracking-[2px] text-[#f1c40f]">Amount?</h2>
            <p className="opacity-80 text-base mb-10">कृपया राशि बताएं</p>
            <div className="flex space-x-2 items-center justify-center h-16">
              {[1, 2, 3, 4, 5].map((i) => (
                <div 
                  key={i} 
                  className="w-2 bg-[#f1c40f] rounded-full animate-[pulse_1s_ease-in-out_infinite]" 
                  style={{ height: `${20 + Math.random() * 40}px`, animationDelay: `${i * 0.15}s` }}
                ></div>
              ))}
            </div>
            <p className="text-sm opacity-90 mt-10 text-[#f1c40f]">"Five hundred" / "पांच सौ"</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      case 125:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-6 uppercase tracking-[2px] text-[#f1c40f]">Voice Assist</h2>
            <div className="mt-8 w-[40px] h-[40px] border-[4px] border-white/10 border-t-[#f1c40f] rounded-full animate-spin"></div>
            <p className="text-base opacity-90 mt-8 text-[#f1c40f] animate-pulse">Processing amount... / राशि प्रोसेस हो रही है...</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      case 126:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-6 uppercase tracking-[2px] text-[#3498db]">Amount Understood</h2>
            <p className="text-[10px] mb-4 opacity-70 uppercase tracking-widest text-[#3498db]">राशि समझी गई</p>
            <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="text-[#3498db] mb-6 bg-[#3498db]/10 p-5 rounded-full border border-[#3498db]/30">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 17l-5 5-5-5"/></svg>
            </motion.div>
            <p className="text-3xl font-bold tracking-wider text-[#3498db]">₹500</p>
          </div>
        );
      case 13:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-4 uppercase tracking-[2px] text-[#2ecc71]">Transaction Complete</h2>
            <p className="text-[10px] mb-6 opacity-70 uppercase tracking-widest text-[#2ecc71]">लेन-देन पूरा हुआ</p>
            <p className="opacity-80 text-base mb-2">Please take your card</p>
            <p className="opacity-80 text-base mb-4">कृपया अपना कार्ड लें</p>
            <div className="text-[#f1c40f] animate-pulse mt-6">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 17l-5 5-5-5"/></svg>
            </div>
          </div>
        );
      case 14:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-2 uppercase tracking-[2px] text-[#2ecc71]">Thank You</h2>
            <p className="opacity-80 text-base mb-6">धन्यवाद</p>
            <p className="opacity-80 text-base mb-1 uppercase tracking-[1px] text-[#2ecc71]">Transaction Complete</p>
            <p className="opacity-80 text-sm text-[#2ecc71]">लेन-देन सफल रहा</p>
          </div>
        );
      case 15:
        return (
          <div className="flex flex-col items-center text-center w-full relative h-[460px] justify-center">
            <h2 className="text-2xl mb-4 uppercase tracking-[2px] text-[#00d4ff]">Insert Card</h2>
            <p className="opacity-80 text-base mb-4">कार्ड डालें</p>
            <div className="mt-8 w-[40px] h-[40px] border-[4px] border-white/10 border-t-[#00d4ff] rounded-full animate-spin"></div>
            <p className="text-sm text-[#00d4ff] mt-4 animate-pulse uppercase tracking-widest">Processing...</p>
            <div className="absolute bottom-[20px] right-0 translate-y-[20px]">
               <SidebarActionRight text="Cancel" subtext="रद्द करें" isCancel />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-screen h-screen bg-[#121212] flex items-center justify-center m-0 p-0 overflow-hidden">
      <div 
        ref={containerRef}
        className="w-[1100px] h-[920px] bg-atm-body rounded-[40px] p-10 shadow-[inset_0_0_50px_rgba(0,0,0,0.5),auto_30px_60px_rgba(0,0,0,0.8)] border-[4px] border-[#1a1a1a] grid grid-cols-[1fr_1.5fr] gap-8 shrink-0 origin-center"
      >
        
        {/* Upper Section */}
        <div className="col-span-2 flex flex-row items-center justify-center gap-[40px]">
          {/* Left Buttons */}
          <div className="flex flex-col justify-between h-[460px] py-6 relative z-20 mt-[30px]">
            {['L1', 'L2', 'L3', 'L4'].map((btn) => {
              const isEnabled = isEnabledLeft(btn);
              return (
                <button
                  key={btn}
                  className={`w-[50px] h-[40px] bg-gradient-to-tr from-[#555] to-[#7f8c8d] rounded-sm border-y border-x-4 border-r-[#95a5a6] border-l-[#333] border-y-[#444] shadow-[0_4px_6px_rgba(0,0,0,0.5)] ${isEnabled ? 'cursor-pointer hover:brightness-125 focus:brightness-125 active:translate-y-[2px] active:shadow-[0_2px_4px_rgba(0,0,0,0.5)]' : 'opacity-40 cursor-not-allowed grayscale'} relative group transition-all duration-150`}
                  onClick={() => isEnabled && handleSideBtn(btn)}
                  disabled={!isEnabled}
                >
                  {isEnabled && (
                    <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#00ffcc] rounded-full animate-pulse blur-[1px] shadow-[0_0_10px_#00ffcc]"></div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Screen Wrapper */}
          <div className="flex-grow w-[700px] h-[540px] bg-[#0a0a0a] border-[16px] border-atm-bezel rounded-xl relative overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.8),0_10px_30px_rgba(0,0,0,0.5)]">
            <div className="w-full h-full bg-[linear-gradient(to_bottom,#0a192f,#020617)] p-8 flex flex-col items-center justify-center text-center font-mono text-text-primary custom-text-shadow relative shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]">
              {/* Subtle Grid Background */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(#00ffcc 1px, transparent 1px), linear-gradient(90deg, #00ffcc 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full flex flex-col items-center justify-center"
                >
                  {renderScreenState()}
                </motion.div>
              </AnimatePresence>

              {/* Status bar */}
              <div className="absolute bottom-0 left-0 w-full bg-black/40 px-4 py-2 text-sm flex justify-between text-[rgba(0,212,255,0.6)] uppercase tracking-wider font-sans">
                <span>Secure Connection: Active</span>
                <span>BTB-ATM-8942-MUMBAI</span>
              </div>
            </div>
            {/* Screen Glare Effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none"></div>
          </div>

          {/* Right Buttons */}
          <div className="flex flex-col justify-between h-[460px] py-6 relative z-20 mt-[30px]">
            {['R1', 'R2', 'R3', 'R4'].map((btn) => {
              const isEnabled = isEnabledRight(btn);
              return (
                <button
                  key={btn}
                  className={`w-[50px] h-[40px] bg-gradient-to-tr from-[#555] to-[#7f8c8d] rounded-sm border-y border-x-4 border-l-[#95a5a6] border-r-[#333] border-y-[#444] shadow-[0_4px_6px_rgba(0,0,0,0.5)] ${isEnabled ? 'cursor-pointer hover:brightness-125 focus:brightness-125 active:translate-y-[2px] active:shadow-[0_2px_4px_rgba(0,0,0,0.5)]' : 'opacity-40 cursor-not-allowed grayscale'} relative group transition-all duration-150`}
                  onClick={() => isEnabled && handleSideBtn(btn)}
                  disabled={!isEnabled}
                >
                  {isEnabled && btn !== 'R4' && (
                    <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#00ffcc] rounded-full animate-pulse blur-[1px] shadow-[0_0_10px_#00ffcc]"></div>
                  )}
                  {isEnabled && btn === 'R4' && (
                    <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#ff4757] rounded-full animate-pulse blur-[1px] shadow-[0_0_10px_#ff4757]"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lower Section */}
        <div className="col-span-2 grid grid-cols-[2fr_1.2fr] gap-10 pt-0">
          {/* Keypad */}
          <div className="grid grid-cols-3 grid-rows-4 gap-[10px] justify-center bg-keypad-bg p-4 rounded-xl border-[2px] border-[#333] justify-self-center justify-self-end w-fit">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                onClick={() => pressKey(num.toString())}
                className="w-[60px] h-[40px] bg-[#444] border-none rounded-[4px] text-white text-xl font-bold cursor-pointer shadow-[0_4px_#222] active:translate-y-[2px] active:shadow-[0_2px_#111] flex items-center justify-center hover:bg-[#555] hover:shadow-[0_4px_#333] transition-all"
              >
                {num}
            </button>
            ))}
            <button
              onClick={pressClear}
              className="w-[60px] h-[40px] bg-[#e74c3c] border-none rounded-[4px] text-white text-lg font-bold cursor-pointer shadow-[0_4px_#c0392b] active:translate-y-[2px] active:shadow-[0_2px_#962d22] flex items-center justify-center hover:bg-[#c0392b] transition-all"
            >
              DEL
            </button>
            <button
              onClick={() => pressKey('0')}
              className="w-[60px] h-[40px] bg-[#444] border-none rounded-[4px] text-white text-xl font-bold cursor-pointer shadow-[0_4px_#222] active:translate-y-[2px] active:shadow-[0_2px_#111] flex items-center justify-center hover:bg-[#555] transition-all"
            >
              0
            </button>
            <button
              onClick={pressClearAll}
              className="w-[60px] h-[40px] bg-[#f1c40f] border-none rounded-[4px] text-white text-lg font-bold cursor-pointer shadow-[0_4px_#f39c12] active:translate-y-[2px] active:shadow-[0_2px_#e67e22] flex items-center justify-center hover:bg-[#f39c12] transition-all"
            >
              CLR
            </button>
            <button
              onClick={pressEnter}
              className="col-span-3 w-full h-[40px] bg-[#2ecc71] border-none rounded-[4px] text-white text-xl font-bold cursor-pointer shadow-[0_4px_#27ae60] active:translate-y-[2px] active:shadow-[0_2px_#2ecc71] flex items-center justify-center hover:bg-[#27ae60] transition-all tracking-wider"
            >
              ENTER
            </button>
          </div>

          {/* Card Slot Area */}
          <div className="flex flex-col gap-4 md:gap-5 items-center lg:items-start w-full lg:pl-10">
            <div className="w-full flex flex-col items-center lg:items-end lg:pr-10 relative">
              <div className="text-xs text-[#95a5a6] mb-2 font-bold tracking-widest text-[#7f8c8d]">
                CARD READER
              </div>
              <div 
                className={`w-[200px] md:w-[250px] h-[10px] md:h-[12px] bg-[#111] rounded-md border-[2px] border-[#555] relative card-slot z-20 ${step === 1 && !isCardInserted ? 'cursor-pointer hover:border-[#2ecc71] hover:shadow-[0_0_10px_#2ecc71]' : ''}`}
                onClick={() => { if (step === 1) handleInsertCardSequence(); }}
              >
                {step === 1 && !isCardInserted && (
                  <div className="absolute top-[-4px] left-1/2 -translate-x-1/2 w-[60px] h-[8px] bg-[#2ecc71] rounded-[10px] shadow-[0_0_15px_#2ecc71] animate-pulse cursor-pointer pointer-events-none" />
                )}
                {isCardEjecting && (
                  <div className="absolute top-[-4px] left-1/2 -translate-x-1/2 w-[60px] h-[8px] bg-[#f1c40f] rounded-[10px] shadow-[0_0_15px_#f1c40f] animate-pulse cursor-pointer pointer-events-none" />
                )}
              </div>
              
              {/* Animating Card Element */}
              <AnimatePresence>
                {!isCardInserted && step === 15 && !isCardEjecting && (
                  <motion.div
                    key="inserting-card"
                    initial={{ opacity: 0, y: 120 }}
                    animate={{ opacity: 1, y: 20 }}
                    exit={{ y: -40, opacity: 0, transition: { duration: 0.8, ease: "easeIn" } }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="absolute top-0 right-1/2 translate-x-1/2 lg:right-[80px] lg:translate-x-0 w-[140px] h-[90px] bg-gradient-to-tr from-blue-700 to-blue-500 rounded-lg border-2 border-white/20 shadow-[0_10px_20px_rgba(0,0,0,0.5)] flex flex-col justify-end p-2 z-0"
                  >
                    <div className="w-[30px] h-[20px] bg-yellow-400 rounded-sm mb-2 opacity-90 border-r-2 border-b-2 border-yellow-600 shadow-sm" />
                    <div className="w-full h-[4px] bg-white/40 rounded-full mb-1.5" />
                    <div className="w-2/3 h-[4px] bg-white/40 rounded-full" />
                  </motion.div>
                )}
                
                {isCardEjecting && (
                  <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ opacity: 1, y: 30 }}
                    exit={{ opacity: 0, y: 50, transition: { duration: 0.4 } }}
                    className="absolute top-0 right-1/2 translate-x-1/2 lg:right-[80px] lg:translate-x-0 w-[140px] h-[90px] bg-gradient-to-tr from-blue-700 to-blue-500 rounded-lg border-2 border-white/20 shadow-[0_10px_20px_rgba(0,0,0,0.5)] flex flex-col justify-end p-2 z-0 cursor-pointer hover:translate-y-2 transition-transform"
                    onClick={handleTakeCard}
                  >
                    <div className="w-[30px] h-[20px] bg-yellow-400 rounded-sm mb-2 opacity-90 border-r-2 border-b-2 border-yellow-600 shadow-sm" />
                    <div className="w-full h-[4px] bg-white/40 rounded-full mb-1.5" />
                    <div className="w-2/3 h-[4px] bg-white/40 rounded-full" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="w-full flex flex-col items-center lg:items-end lg:pr-6 md:mt-8 mt-4 relative pt-6 z-10">
              <div className="text-xs text-[#95a5a6] mb-2 font-bold tracking-widest text-[#7f8c8d]">
                CASH DISPENSER
              </div>
              <div className="w-[260px] md:w-[300px] h-[12px] md:h-[15px] bg-[#111] rounded-[2px] border-[2px] border-[#444] shadow-[inset_0_2px_5px_rgba(0,0,0,0.8)] relative z-20"></div>
              
              <AnimatePresence>
                {step === 6 && !isCashTaken && !isUpiFlow && (
                  <motion.div
                    initial={{ opacity: 0, y: -20, scaleY: 0.5 }}
                    animate={{ opacity: 1, y: 5, scaleY: 1 }}
                    exit={{ opacity: 0, y: 50, transition: { duration: 0.4 } }}
                    className="absolute top-[40px] right-1/2 translate-x-1/2 lg:right-[40px] lg:translate-x-0 w-[180px] md:w-[220px] h-[80px] bg-[#2ecc71] rounded flex flex-col justify-center items-center cursor-pointer z-10 hover:brightness-110 shadow-[0_10px_20px_rgba(0,0,0,0.5)] border-2 border-[#27ae60] bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.05)_10px,rgba(0,0,0,0.05)_20px)]"
                    onClick={handleTakeCash}
                  >
                     <div className="w-full h-full absolute inset-0 flex items-center justify-center flex-col gap-1">
                       <span className="w-16 h-1 bg-white/30 rounded-full"></span>
                       <span className="w-20 h-1 bg-white/30 rounded-full"></span>
                     </div>
                     <span className="text-white/90 font-mono font-bold text-xl relative z-10 px-4 py-1 rounded-sm bg-black/20 border border-black/10">
                       TAKE CASH
                     </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

