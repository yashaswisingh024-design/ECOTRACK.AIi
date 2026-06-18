import React from "react";
import { UserProfile } from "../types";
import { defaultQuizQuestions } from "../utils";
import { GraduationCap, Award, CheckCircle2, ChevronRight, RefreshCw, XCircle, Info, BookOpen } from "lucide-react";

interface LearningCenterProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export default function LearningCenter({ profile, setProfile }: LearningCenterProps) {
  // Quiz states
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState<number>(0);
  const [selectedOption, setSelectedOption] = React.useState<number | null>(null);
  const [hasCheckedAnswer, setHasCheckedAnswer] = React.useState<boolean>(false);
  const [correctAnswersCount, setCorrectAnswersCount] = React.useState<number>(0);
  const [quizFinished, setQuizFinished] = React.useState<boolean>(false);
  const [pointsRewarded, setPointsRewarded] = React.useState<boolean>(false);

  const currentQuestion = defaultQuizQuestions[currentQuestionIndex];

  const handleOptionSelect = (optionIndex: number) => {
    if (hasCheckedAnswer) return;
    setSelectedOption(optionIndex);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || hasCheckedAnswer) return;
    
    setHasCheckedAnswer(true);
    if (selectedOption === currentQuestion.correctOptionIndex) {
      setCorrectAnswersCount(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setHasCheckedAnswer(false);

    if (currentQuestionIndex + 1 < defaultQuizQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setHasCheckedAnswer(false);
    setCorrectAnswersCount(0);
    setQuizFinished(false);
    setPointsRewarded(false);
  };

  React.useEffect(() => {
    // Reward points and badge if they finish quiz with a perfect score (5/5)
    if (quizFinished && correctAnswersCount === defaultQuizQuestions.length && !pointsRewarded) {
      setPointsRewarded(true);
      setProfile(prev => {
        const alreadyHasBadge = prev.badges.some(b => b.id === "bg-scholar");
        const updatedBadges = [...prev.badges];
        if (!alreadyHasBadge) {
          updatedBadges.push({
            id: "bg-scholar",
            title: "Climate Literate",
            description: "Achieved a perfect score in our Interactive Carbon Literacy Quiz.",
            icon: "GraduationCap",
            unlockedAt: new Date().toISOString(),
            category: "quizzes"
          });
        }
        const updated = {
          ...prev,
          points: prev.points + 100, // +100 Points reward!
          badges: updatedBadges
        };
        localStorage.setItem("ecotrack_user_profile", JSON.stringify(updated));
        return updated;
      });
    }
  }, [quizFinished, correctAnswersCount]);

  return (
    <div id="learning-section" className="space-y-12 pb-16 animate-fade-in max-w-5xl mx-auto">
      
      {/* Intro Banner */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <BookOpen className="w-6 h-6 text-emerald-500 animate-spin-slow" />
          Interactive Environmental Education Hub
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Build climate literacy, test your greenhouse science knowledge, and unlock eco-badges.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        
        {/* Left Interactive Carbon Quiz component (3 Columns) */}
        <div className="lg:col-span-3 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col" id="quiz-card">
          
          <div className="bg-gradient-to-r from-emerald-500/10 to-teal-550/10 p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-650 dark:text-slate-200 uppercase tracking-widest flex items-center gap-1.5ClassName">
              <GraduationCap className="w-5 h-5 text-emerald-500" />
              Green Carbon Literacy Quiz
            </h3>
            <span className="text-[10px] bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 font-bold px-2.5 py-0.5 rounded">
              {quizFinished ? "COMPLETED" : `Q: ${currentQuestionIndex + 1} / ${defaultQuizQuestions.length}`}
            </span>
          </div>

          <div className="p-6 space-y-6">
            {!quizFinished ? (
              /* ONGOING QUIZ */
              <div className="space-y-5">
                <h4 className="text-sm font-extrabold text-slate-805 dark:text-white leading-relaxed">
                  {currentQuestion.question}
                </h4>

                <div className="space-y-2">
                  {currentQuestion.options.map((option, idx) => {
                    let btnColor = "border-slate-150 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-850 text-slate-705 dark:text-slate-300";
                    if (selectedOption === idx) {
                      btnColor = "border-indigo-500 bg-indigo-50/40 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500/10 font-medium";
                    }
                    if (hasCheckedAnswer) {
                      if (idx === currentQuestion.correctOptionIndex) {
                        btnColor = "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold";
                      } else if (selectedOption === idx) {
                        btnColor = "border-red-500 bg-red-500/10 text-red-650 dark:text-red-400 font-medium";
                      } else {
                        btnColor = "border-slate-100 opacity-40 text-slate-400 cursor-not-allowed";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionSelect(idx)}
                        disabled={hasCheckedAnswer}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all flex items-center justify-between ${btnColor} cursor-pointer`}
                      >
                        <span>{option}</span>
                        {hasCheckedAnswer && idx === currentQuestion.correctOptionIndex && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        )}
                        {hasCheckedAnswer && selectedOption === idx && idx !== currentQuestion.correctOptionIndex && (
                          <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanatory feedback text (if submitted) */}
                {hasCheckedAnswer && (
                  <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800 text-[11px] leading-relaxed text-slate-650 dark:text-slate-300 flex items-start gap-2 animate-feed-in">
                    <Info className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-slate-800 dark:text-white mb-0.5">
                        {selectedOption === currentQuestion.correctOptionIndex ? "🎯 Correct Answer!" : "❌ Incorrect Options"}
                      </p>
                      <p>{currentQuestion.explanation}</p>
                    </div>
                  </div>
                )}

                {/* Stepped Actions bar */}
                <div className="border-t border-slate-100 dark:border-slate-850 pt-4 flex justify-end">
                  {!hasCheckedAnswer ? (
                    <button
                      onClick={handleCheckAnswer}
                      disabled={selectedOption === null}
                      className="px-5 py-2.5 bg-slate-900 text-white hover:bg-slate-800 rounded-xl text-xs font-bold disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-650 text-slate-950 hover:from-emerald-450 hover:to-teal-550 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {currentQuestionIndex + 1 === defaultQuizQuestions.length ? "Finish Quiz" : "Next Question"}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

              </div>
            ) : (
              /* QUIZ COMPLETED PANEL */
              <div className="text-center py-6 space-y-5">
                <div className="w-14 h-14 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8" />
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-lg font-bold text-slate-850 dark:text-white">Climatic Quiz Completed!</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    You have answered <strong>{correctAnswersCount} / {defaultQuizQuestions.length}</strong> questions correctly.
                  </p>
                </div>

                {correctAnswersCount === defaultQuizQuestions.length ? (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-600 dark:text-emerald-300 rounded-2xl max-w-sm mx-auto font-medium">
                    🏆 Perfect 100%! You have successfully unlocked <strong>+100 Eco Points</strong> and earned the <strong>Climate Literate</strong> profile badge.
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400">
                    Get 5 out of 5 correct answers to lock down the badge and 100 points reward! Give it another try.
                  </p>
                )}

                <div className="flex justify-center gap-4 pt-2">
                  <button
                    onClick={handleRestartQuiz}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Retry Quiz
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Articles panel (2 Columns) */}
        <div className="lg:col-span-2 space-y-6" id="educational-articles">
          
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Sustainable Living Guides</h3>

          {/* Article 1 */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-4.5 space-y-3.5 shadow-sm hover:translate-y-[-2px] transition-transform">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
              🌱 The Lifecycle Cost of expedited Shipping
            </h4>
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              When we select "1-Day Express Shipping", logistic fleets dispatch aircraft and half-empty cargo vehicles directly into transit routes. Allowing standard 3to5-day ground delivery saves up to <strong>75% in transit equivalent carbon emissions</strong> because items sync directly inside high density rail grids.
            </p>
          </div>

          {/* Article 2 */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-4.5 space-y-3.5 shadow-sm hover:translate-y-[-2px] transition-transform">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
              💡 Home HVAC Heat-Exchange Optimization
            </h4>
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              Heating and ventilation drives 45% of standard household utility costs. Upgrading from traditional radiant baseboards to specialized <strong>Electric Air-Source Heat Pumps</strong> saves energy relative to the climate boundary up to <strong>300% efficiency limits</strong>, drawing ambient atmospheric warmth instead of combusting fossils directly.
            </p>
          </div>

          {/* Article 3 */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-4.5 space-y-3.5 shadow-sm hover:translate-y-[-2px] transition-transform">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
              💧 The Anaerobic Decay in Landfill systems
            </h4>
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              Throwing fruits, veggies, and cardboard directly into municipal garbage binds them in compact soils without oxygen, releasing raw <strong>Methane</strong> instead of standard CO2. Adding high-density compost bins allows oxygenated bacterial recycling, releasing rich compost soil with 90% fewer greenhouse gases.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
