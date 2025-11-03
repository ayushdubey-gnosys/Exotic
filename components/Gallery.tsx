import React from 'react';

const Gallery: React.FC = () => {
  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600', title: 'Ceramic Coating' },
    { url: 'https://images.unsplash.com/photo-1632823469770-0a56d1d9b1e7?w=600', title: 'Paint Protection' },
    { url: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=600', title: 'Interior Detailing' },
    { url: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=600', title: 'Polishing' },
    { url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600', title: 'PPF Application' },
    { url: 'https://images.unsplash.com/photo-1617083222379-92a8848d8b67?w=600', title: 'Luxury Cars' },
  ];

  return (
    <section id="gallery" className="relative py-24 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-black to-brand-dark" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold mb-6 text-brand-bronze">
            Our Gallery
          </h2>
          <p className="text-xl text-brand-light-gray max-w-2xl mx-auto">
            Witness the transformation of luxury automobiles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-brand-bronze/20 hover:border-brand-bronze/50 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-xl font-bold text-brand-gold font-cinzel">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
