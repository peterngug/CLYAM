const Give = () => (
  <div className="min-h-screen bg-gradient-to-b from-primary to-blue-900 text-white">
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Give Generously</h1>
      <p className="text-xl text-center mb-12">Your support helps us spread the Gospel and serve our community. 'Bring the whole tithe into the storehouse...' (Malachi 3:10)</p>
      
      <div className="max-w-md mx-auto bg-white text-primary p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">M-Pesa Donation</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Phone Number</label>
            <input type="tel" className="w-full p-3 border rounded-lg" placeholder="+254 7xx xxx xxx" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Amount (KES)</label>
            <input type="number" className="w-full p-3 border rounded-lg" placeholder="100" min="50" />
          </div>
          <button type="submit" className="w-full bg-accent text-primary py-3 rounded-lg font-semibold hover:bg-yellow-400">
            Donate Now
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-600">Paybill: 123456 | Account: Zeal Ministry</p>
      </div>
    </div>
  </div>
);

export default Give;