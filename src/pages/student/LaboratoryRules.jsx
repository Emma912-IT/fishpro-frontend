import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LaboratoryRules() {
    const navigate = useNavigate();
    const [agreed, setAgreed] = useState(false);

    const handleContinue = () => {
        if (!agreed) return;

        // Remember that this student has accepted the rules
        localStorage.setItem("laboratoryRulesAccepted", "true");

        navigate("/student");
    };

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-8">

            <div className="mx-auto max-w-4xl">

                {/* Header */}
                <div className="mb-8 text-center">

                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white shadow-lg">
                        FP
                    </div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        FishPro Laboratory
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Laboratory Rules and Safety Guidelines
                    </p>

                </div>

                {/* Rules Card */}
                <div className="rounded-2xl bg-white p-6 shadow-xl md:p-8">

                    <div className="mb-6 rounded-xl bg-blue-50 p-5">
                        <h2 className="text-xl font-bold text-blue-800">
                            Important Notice
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-blue-700">
                            Before participating in any FishPro laboratory
                            practical or simulation, every student must read
                            and agree to follow the laboratory rules below.
                        </p>
                    </div>

                    {/* Rules */}
                    <div className="space-y-5">

                        <div className="flex gap-4">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                                1
                            </span>

                            <div>
                                <h3 className="font-semibold text-slate-800">
                                    Follow Laboratory Instructions
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    Follow all instructions provided by the
                                    lecturer or laboratory supervisor during
                                    practical activities.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                                2
                            </span>

                            <div>
                                <h3 className="font-semibold text-slate-800">
                                    Maintain Personal Safety
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    Wear appropriate protective equipment and
                                    maintain safe laboratory practices at all
                                    times.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                                3
                            </span>

                            <div>
                                <h3 className="font-semibold text-slate-800">
                                    Handle Equipment Carefully
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    Use laboratory equipment, instruments, and
                                    materials only as instructed.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                                4
                            </span>

                            <div>
                                <h3 className="font-semibold text-slate-800">
                                    Maintain Cleanliness
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    Keep the laboratory and working area clean
                                    before, during, and after practical work.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                                5
                            </span>

                            <div>
                                <h3 className="font-semibold text-slate-800">
                                    No Unauthorized Activities
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    Do not perform experiments or operate
                                    equipment without authorization or proper
                                    instructions.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                                6
                            </span>

                            <div>
                                <h3 className="font-semibold text-slate-800">
                                    Report Accidents Immediately
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    Immediately report accidents, injuries,
                                    equipment damage, or unsafe conditions to
                                    the lecturer or laboratory supervisor.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                                7
                            </span>

                            <div>
                                <h3 className="font-semibold text-slate-800">
                                    Respect Laboratory Property
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    Do not remove, misuse, or intentionally
                                    damage laboratory equipment or materials.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Agreement */}
                    <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">

                        <label className="flex cursor-pointer items-start gap-3">

                            <input
                                type="checkbox"
                                checked={agreed}
                                onChange={(e) =>
                                    setAgreed(e.target.checked)
                                }
                                className="mt-1 h-5 w-5 accent-blue-600"
                            />

                            <span className="text-sm leading-6 text-slate-700">
                                I have read and understood the laboratory
                                rules. I agree to follow all laboratory
                                safety instructions and guidelines before
                                participating in FishPro practical activities.
                            </span>

                        </label>

                    </div>

                    {/* Continue */}
                    <button
                        onClick={handleContinue}
                        disabled={!agreed}
                        className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                        I Agree & Continue
                    </button>

                </div>

            </div>

        </div>
    );
}

export default LaboratoryRules;