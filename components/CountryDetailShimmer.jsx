import './CountryDetailShimmer.css';

export default function CountryDetailShimmer() {
  return (
    <main>
      <div className="country-details-container">
        <div className="shimmer-back-button"></div>

        <div className="country-details">
          <div className="shimmer-flag"></div>

          <div className="details-text-container">
            <div className="shimmer-title"></div>

            <div className="details-text">
              {[...Array(8)].map((_, index) => (
                <div key={index} className="shimmer-line"></div>
              ))}
            </div>

            <div className="border-countries">
              <div className="shimmer-border-title"></div>

              <div className="shimmer-borders">
                {[...Array(4)].map((_, index) => (
                  <div key={index} className="shimmer-border-btn"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}