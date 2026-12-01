import { useEffect, useState } from 'react';
import { Lock, Plane, QrCode, RefreshCw, ShieldCheck, Timer } from 'lucide-react';
import { DEPARTMENTS } from '../data/mockSeed';
import type { StudentProfile } from '../types';

interface OnboardingScreenProps {
  onComplete: (profile: StudentProfile) => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [authTab, setAuthTab] = useState<'email' | 'qr'>('email');
  const [email, setEmail] = useState('202245012@itc.ac.kr');
  const [otpDigits, setOtpDigits] = useState<string[]>(['8', '4', '1', '9', '', '']);
  const [timerSeconds, setTimerSeconds] = useState(179);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // QR auth state
  const [qrDept, setQrDept] = useState('컴퓨터정보과');
  const [qrStudentId, setQrStudentId] = useState('202245012');
  const [qrName, setQrName] = useState('김*하');
  const [qrScanned, setQrScanned] = useState(false);

  useEffect(() => {
    if (authTab !== 'email') return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [authTab]);

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleDigitChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    setErrorMsg(null);
    if (clean && index < 5) {
      const nextInput = document.getElementById(`otp-box-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleResendCode = () => {
    if (!email.trim().toLowerCase().endsWith('@itc.ac.kr')) {
      setErrorMsg('인하공업전문대학 웹메일(@itc.ac.kr) 계정만 인증 가능합니다.');
      return;
    }
    setErrorMsg(null);
    setTimerSeconds(179);
    setOtpDigits(['8', '4', '1', '9', '2', '6']);
    setToastMsg(`${email}으로 6자리 인증번호(841926)를 발송했습니다.`);
    window.setTimeout(() => setToastMsg(null), 3500);
  };

  const handleSubmitAuth = () => {
    if (authTab === 'email') {
      const trimmedEmail = email.trim().toLowerCase();
      if (!trimmedEmail.endsWith('@itc.ac.kr') || trimmedEmail.length < 12) {
        setErrorMsg('외부 메일은 차단됩니다. @itc.ac.kr 학교 웹메일을 입력해주세요.');
        return;
      }
      const code = otpDigits.join('');
      if (code.length < 4) {
        setErrorMsg('인증번호 6자리를 입력하거나 재전송을 눌러주세요.');
        return;
      }
      const studentId = trimmedEmail.split('@')[0];
      const yearMatch = studentId.slice(2, 4) || '22';
      onComplete({
        email: trimmedEmail,
        studentId,
        department: qrDept,
        admissionYear: `${yearMatch}학번`,
        name: qrName,
        displayLabel: `${qrDept} ${yearMatch}학번 ${qrName}`,
        verifiedSemester: '2026-2학기 갱신됨',
        mannerTemp: 98.4,
        verifiedAt: new Date().toISOString(),
      });
      return;
    }

    if (qrStudentId.trim().length < 6) {
      setErrorMsg('학번을 정확히 입력해주세요.');
      return;
    }
    const yearCode = qrStudentId.slice(2, 4) || '22';
    onComplete({
      email: `${qrStudentId.trim()}@itc.ac.kr`,
      studentId: qrStudentId.trim(),
      department: qrDept,
      admissionYear: `${yearCode}학번`,
      name: qrName.trim() || '김*하',
      displayLabel: `${qrDept} ${yearCode}학번 ${qrName.trim() || '김*하'}`,
      verifiedSemester: '2026-2학기 갱신됨',
      mannerTemp: 98.4,
      verifiedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex flex-col justify-between pb-6">
      <div className="max-w-lg w-full mx-auto px-5 pt-6 md:pt-10 flex-1 flex flex-col">
        {/* Top Brand Row */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#4F46E5] flex items-center justify-center text-white shadow-sm">
              <Plane className="w-5 h-5 -rotate-12" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-[#4F46E5]">
              인하공전 마켓
            </span>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-xs font-bold">
            재학생 전용
          </span>
        </header>

        {/* Hero Copy */}
        <div className="mb-5">
          <h1 className="text-[23px] md:text-[26px] font-extrabold leading-[1.32] text-[#111827] tracking-tight text-balance">
            외부인 0%, 오직 인하공전 학우들만의 안전한 실습·캠퍼스 장터
          </h1>
          <p className="text-[13px] text-[#6B7280] mt-2 leading-relaxed">
            학교 웹메일(@itc.ac.kr) 또는 모바일 학생증으로 3초 만에 인증하세요
          </p>
        </div>

        {/* Campus Exchange Illustration Card */}
        <div className="bg-white rounded-3xl p-2 shadow-[0_6px_24px_rgba(15,23,42,0.05)] border border-slate-100 mb-5 overflow-hidden">
          <img
            src="/src/assets/images/onboarding_campus_exchange_1796096219089.jpg"
            alt="인하공전 학우들이 캠퍼스 앞에서 실습 장비를 직거래하는 일러스트"
            referrerPolicy="no-referrer"
            className="w-full h-40 md:h-48 object-cover rounded-2xl bg-[#EEF2FF]"
          />
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl p-4 md:p-5 shadow-[0_8px_28px_rgba(15,23,42,0.06)] border border-slate-100">
          {/* Segmented Tabs */}
          <div className="grid grid-cols-2 p-1 bg-[#F1F3F8] rounded-xl mb-4">
            <button
              type="button"
              onClick={() => {
                setAuthTab('email');
                setErrorMsg(null);
              }}
              className={`py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                authTab === 'email'
                  ? 'bg-white text-[#4F46E5] shadow-xs'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              웹메일 인증
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('qr');
                setErrorMsg(null);
              }}
              className={`py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                authTab === 'qr'
                  ? 'bg-white text-[#4F46E5] shadow-xs'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              모바일 학생증 QR
            </button>
          </div>

          {authTab === 'email' ? (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="itc-email-input"
                  className="text-xs font-bold text-[#111827]"
                >
                  포털 이메일 인증
                </label>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEF2F2] text-[#DC2626] text-[11px] font-semibold tabular-nums">
                  <Timer className="w-3 h-3" />
                  남은 시간 {formatTimer(timerSeconds)}
                </span>
              </div>

              <input
                id="itc-email-input"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrorMsg(null);
                }}
                placeholder="학번@itc.ac.kr"
                className="w-full h-12 px-4 rounded-2xl border-2 border-[#4F46E5]/80 focus:border-[#4F46E5] focus:outline-none text-sm font-medium text-[#111827] bg-white mb-4"
              />

              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#6B7280]">
                  인증번호 6자리 입력
                </span>
                <button
                  type="button"
                  onClick={handleResendCode}
                  className="text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  재전송
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2 mb-4">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-box-${idx}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleDigitChange(idx, e.target.value)}
                    placeholder="•"
                    className={`h-12 text-center text-base font-bold rounded-xl border transition-colors focus:outline-none tabular-nums ${
                      digit
                        ? 'border-[#4F46E5] bg-white text-[#111827]'
                        : 'border-slate-200 bg-[#F8FAFC] text-slate-400 focus:border-[#4F46E5]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setAuthTab('qr')}
                className="w-full py-2 flex items-center justify-center gap-1.5 text-xs font-bold text-[#4F46E5] hover:underline cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                스마트캠퍼스 모바일 학생증 QR 간편인증
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-2xl bg-[#F8F9FE] border border-indigo-100 p-4 flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-white border-2 border-[#4F46E5]/30 flex flex-col items-center justify-center shrink-0 relative">
                  <QrCode className="w-12 h-12 text-[#4F46E5]" />
                  {qrScanned && (
                    <span className="absolute -bottom-1.5 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                      인식완료
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-[#4F46E5]">
                    인하공전 스마트캠퍼스 학생증
                  </p>
                  <p className="text-sm font-bold text-[#111827] mt-0.5">
                    {qrDept} · {qrStudentId}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQrScanned(true);
                      setToastMsg('모바일 학생증 QR 재학 상태 확인 완료 (2026-2학기 재학)');
                      window.setTimeout(() => setToastMsg(null), 3000);
                    }}
                    className="mt-2 px-3 py-1.5 rounded-lg bg-[#EEF2FF] text-[#4F46E5] text-xs font-bold hover:bg-indigo-100 cursor-pointer"
                  >
                    {qrScanned ? 'QR 인증 확인됨' : 'QR 코드 스캔 시뮬레이션'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    소속 학과
                  </label>
                  <select
                    value={qrDept}
                    onChange={(e) => setQrDept(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-white focus:outline-none focus:border-[#4F46E5]"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    학번 / 이름
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={qrStudentId}
                      onChange={(e) => setQrStudentId(e.target.value)}
                      className="w-24 h-10 px-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 tabular-nums focus:outline-none focus:border-[#4F46E5]"
                    />
                    <input
                      type="text"
                      value={qrName}
                      onChange={(e) => setQrName(e.target.value)}
                      className="flex-1 min-w-0 h-10 px-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#4F46E5]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {errorMsg && (
            <p className="mt-3 text-xs font-semibold text-[#DC2626] bg-red-50 px-3 py-2 rounded-xl">
              {errorMsg}
            </p>
          )}
          {toastMsg && (
            <p className="mt-3 text-xs font-semibold text-[#4F46E5] bg-[#EEF2FF] px-3 py-2 rounded-xl flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{toastMsg}</span>
            </p>
          )}
        </div>

        {/* Security Assurance Pill */}
        <div className="mt-4 px-4 py-3 rounded-2xl bg-[#EEF2FF] flex items-center justify-center gap-2 text-[#4F46E5] text-xs font-bold">
          <Lock className="w-3.5 h-3.5 shrink-0" />
          <span>외부인 거래 시도 100% 원천 차단 / 재학생 신원 보증</span>
        </div>

        {/* Primary Bottom CTA */}
        <div className="mt-6">
          <button
            type="button"
            onClick={handleSubmitAuth}
            className="w-full h-14 rounded-2xl bg-[#FF5A36] hover:bg-[#e84b28] active:scale-[0.99] text-white text-[15px] font-bold shadow-[0_10px_24px_rgba(255,90,54,0.28)] transition-all cursor-pointer"
          >
            인하공전 학생 인증하고 시작하기
          </button>
        </div>
      </div>
    </div>
  );
}
