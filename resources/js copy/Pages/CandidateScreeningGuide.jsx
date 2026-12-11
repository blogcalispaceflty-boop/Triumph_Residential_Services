
import React from 'react';
import { Head } from '@inertiajs/react';

export default function CandidateScreeningGuide() {
    return (
        <>
            <Head title="Candidate Screening Guide" />

            <div className="fixed inset-0 h-screen w-screen overflow-hidden bg-white">
                <iframe
                    src="https://scribehow.com/embed/Managing_Candidate_Screening_and_MCQ_Assessments_in_Navkar_HR__H-3QaX84ScGl0AC_Xt64DQ?as=scrollable"
                    title="Managing Candidate Screening and MCQ Assessments"
                    allow="fullscreen"
                    loading="lazy"
                    className="block h-full w-full border-0"
                />
            </div>
        </>
    );
}

// import React from 'react';
// import { Head } from '@inertiajs/react';

// export default function CandidateScreeningGuide() {
//     return (
//         <>
//             <Head title="Candidate Screening Guide" />

//             <div className="min-h-screen w-full bg-white">
//                 <iframe
//                     src="https://scribehow.com/embed/Managing_Candidate_Screening_and_MCQ_Assessments_in_Navkar_HR__H-3QaX84ScGl0AC_Xt64DQ?as=scrollable"
//                     title="Managing Candidate Screening and MCQ Assessments"
//                     allow="fullscreen"
//                     loading="lazy"
//                     className="block w-full min-h-screen border-0"
//                     scrolling="yes"
//                 />
//                 <span>lll</span>
//             </div>
//         </>
//     );
// }
