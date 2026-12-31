import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faBookOpen,
} from "@fortawesome/free-solid-svg-icons";

const publications = [
  {
    year: "2026",
    type: "First-author preprint",
    title:
      "Sex differences in genetic liability to modifiable Alzheimer’s disease risk factors",
    authors:
      "Rakshya U. Sharma, Paulina Tolosa-Tort, Meri Okorie, Aadrita Chatterjee, Caroline Jonson, Kristine Yaffe, Michael E. Belloy, Shea J. Andrews, ADGC, and the HABS-HD Study Team",
    journal: "medRxiv",
    url: "https://doi.org/10.64898/2026.10.01.26364536",
    doi: "10.64898/2026.10.01.26364536",
  },
  {
    year: "2026",
    type: "Peer-reviewed article",
    title:
      "Integrative Effects of Telomere Length, Epigenetic Age, and Mitochondrial DNA Abundance in Alzheimer Disease",
    authors:
      "Shea J. Andrews, Rakshya U. Sharma, Brendan A. Mitchell, Tong Tong, Luke W. Bonham, Alan E. Renton, Xiaoling Zhang, Marina Sirota, Duygu Tosun, Kristine Yaffe, et al.",
    journal: "Neurology Genetics, 12(6), e200455",
    url: "https://www.ovid.com/jnls/neung/fulltext/10.1212/nxg.0000000000200455~integrative-effects-of-telomere-length-epigenetic-age-and",
    doi: "10.1212/NXG.0000000000200455",
  },
  {
    year: "2026",
    type: "Peer-reviewed article",
    title:
      "Toward personalized medicine in AD/ADRD through genetic-exposome dementia risk assessments",
    authors:
      "Paulina Tolosa-Tort, Meri Okorie, Aadrita Chatterjee, Ana I. Boeriu, Rakshya U. Sharma, and Shea J. Andrews",
    journal: "npj Dementia",
    url: "https://doi.org/10.1038/s44400-026-00087-7",
    doi: "10.1038/s44400-026-00087-7",
  },
  {
    year: "2026",
    type: "Preprint",
    title:
      "Orthogonal Contributions of Genetic, Clinical, and Social Determinants of Health Risk Burdens on Alzheimer’s Disease Pathophysiology",
    authors:
      "Meri Okorie, Xiaqing Jiang, Paulina Tolosa-Tort, Rakshya U. Sharma, Alexandra L. Clark, Kristine Yaffe, Jennifer S. Yokoyama, Shea Andrews, and the Health and Aging Brain Study–Health Disparities",
    journal: "medRxiv",
    url: "https://doi.org/10.64898/2026.07.07.26357509",
    doi: "10.64898/2026.07.07.26357509",
  },
  {
    year: "2026",
    type: "Peer-reviewed article",
    title:
      "Evaluating the causal effect of mitochondrial dysfunction on Alzheimer’s and Parkinson’s disease using Polygenic Risk Scores and Mendelian Randomization",
    authors:
      "Aadrita Chatterjee, Brian Alvarez Alvarez, Rakshya U. Sharma, et al.",
    journal: "Alzheimer’s & Dementia",
    url: "https://doi.org/10.1002/alz.71469",
    doi: "10.1002/alz.71469",
  },
  {
    year: "2025",
    type: "Peer-reviewed article",
    title:
      "Diagnosing missed cases of spinal muscular atrophy in genome, exome, and panel sequencing data sets",
    authors: "Ben Weisburd, Rakshya Sharma, Villem Pata, et al.",
    journal: "Genetics in Medicine",
    url: "https://doi.org/10.1016/j.gim.2024.101336",
    doi: "10.1016/j.gim.2024.101336",
  },
];

const Publications = () => {
  return (
    <main className="min-h-screen px-6 pt-28 pb-20 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-3xl">
          <p className="font-semibold tracking-widest text-indigo-700 uppercase">
            Scholarly work
          </p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">
            Publications & Preprints
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Peer-reviewed and preprint research spanning statistical genetics,
            neurodegenerative disease, genomic diagnostics, and precision
            health.
          </p>
          <a
            href="https://orcid.org/0000-0002-7026-6598"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center mt-5 font-bold text-indigo-700 hover:text-indigo-900"
          >
            View ORCID record
            <FontAwesomeIcon
              icon={faArrowUpRightFromSquare}
              className="ml-2"
            />
          </a>
        </div>

        <div className="mt-12 space-y-6">
          {publications.map((publication) => (
            <article
              key={publication.title}
              role={publication.url ? "link" : undefined}
              tabIndex={publication.url ? 0 : undefined}
              aria-label={publication.url ? `Open publication: ${publication.title}` : undefined}
              onClick={publication.url ? () => window.open(publication.url, "_blank", "noopener,noreferrer") : undefined}
              onKeyDown={publication.url ? (event) => { if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); window.open(publication.url, "_blank", "noopener,noreferrer"); } } : undefined}
              className={`p-6 bg-white border border-gray-200 shadow-sm md:p-8 rounded-2xl ${publication.url ? "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700" : ""}`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 text-sm font-bold text-white bg-indigo-800 rounded-full">
                  {publication.year}
                </span>
                <span className="text-sm font-semibold text-gray-500">
                  {publication.type}
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-bold leading-snug text-gray-900">
                {publication.title}
              </h2>
              <p className="mt-3 leading-relaxed text-gray-600">
                {publication.authors}
              </p>
              <p className="mt-2 font-semibold text-gray-800">
                {publication.journal}
              </p>
              {publication.url ? (
                <a
                  href={publication.url}
                  onClick={(event) => event.stopPropagation()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center mt-5 font-bold text-indigo-700 hover:text-indigo-900"
                >
                  <FontAwesomeIcon icon={faBookOpen} className="mr-2" />
                  DOI: {publication.doi}
                </a>
              ) : (
                <p className="mt-5 text-sm italic text-gray-500">
                  Citation listed in the CV; a public article link was not
                  provided.
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Publications;
