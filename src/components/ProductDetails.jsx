
const NutriScore = ({ grade }) => {
    const scores = ['a', 'b', 'c', 'd', 'e'];
    const colors = {
        a: '#038141',
        b: '#85BB2F',
        c: '#FECB02',
        d: '#EE8100',
        e: '#E63E11',
    };

    if (!grade) return null;
    const lowerGrade = grade.toLowerCase();

    return (
        <div style={{ display: 'flex', gap: '4px', marginTop: '1rem', marginBottom: '1rem' }}>
            {scores.map((score) => (
                <div
                    key={score}
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: score === lowerGrade ? colors[score] : '#334155',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: '1.2rem',
                        opacity: score === lowerGrade ? 1 : 0.3,
                        transform: score === lowerGrade ? 'scale(1.2)' : 'scale(1)',
                        boxShadow: score === lowerGrade ? `0 0 10px ${colors[score]}` : 'none',
                        border: score === lowerGrade ? '2px solid white' : 'none',
                    }}
                >
                    {score.toUpperCase()}
                </div>
            ))}
        </div>
    );
};

const ProductDetails = ({ product }) => {
    if (!product) return null;

    return (
        <div className="product-details fade-in" style={{ width: '100%', textAlign: 'center' }}>
            <div className="glass" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                {product.image && (
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{
                            width: '100%',
                            maxWidth: '200px',
                            borderRadius: '12px',
                            objectFit: 'cover',
                            marginBottom: '1rem',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                    />
                )}

                <h2 style={{ fontSize: '1.8rem', lineHeight: '1.2', color: '#f8fafc' }}>
                    {product.name}
                </h2>
                <p style={{ color: '#94a3b8', fontSize: '1rem', marginBottom: '0.5rem' }}>{product.brand}</p>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <NutriScore grade={product.nutriscore} />
                </div>
            </div>

            <div className="glass" style={{ padding: '1.5rem', textAlign: 'left' }}>
                <h3 style={{ borderBottom: '1px solid #334155', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                    Ingredientes
                </h3>
                <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {product.ingredients}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '8px', textAlign: 'center' }}>
                        <span style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8' }}>Calorías</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{product.calories}</span>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '8px', textAlign: 'center' }}>
                        <span style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8' }}>Azúcar</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{product.sugar}g</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
