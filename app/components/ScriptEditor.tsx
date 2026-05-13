import { Plus, Save, Download, Eye, MessageSquare } from 'lucide-react';

export default function ScriptEditor() {
  const scenes = [
    { id: 1, number: 1, title: 'INT. LABORATOIRE - NUIT', duration: '2:30', active: true },
    { id: 2, number: 2, title: 'EXT. VAISSEAU SPATIAL - JOUR', duration: '1:45', active: false },
    { id: 3, number: 3, title: 'INT. SALLE DE CONTRÔLE - NUIT', duration: '3:15', active: false },
    { id: 4, number: 4, title: 'INT. COULOIR - JOUR', duration: '0:45', active: false },
    { id: 5, number: 5, title: 'EXT. PLANÈTE INCONNUE - JOUR', duration: '4:00', active: false },
  ];

  const comments = [
    {
      id: 1,
      user: 'Marcus Wright',
      avatar: 'MW',
      time: '10 min',
      content: 'Cette scène est excellente ! Le suspense fonctionne parfaitement.',
      line: 12,
    },
    {
      id: 2,
      user: 'Elena Rodriguez',
      avatar: 'ER',
      time: '25 min',
      content: 'On pourrait ajouter plus de description visuelle ici ?',
      line: 23,
    },
    {
      id: 3,
      user: 'David Kim',
      avatar: 'DK',
      time: '1h',
      content: 'Le dialogue est un peu long. On pourrait le condenser.',
      line: 45,
    },
  ];

  const collaborators = [
    { name: 'Sarah Chen', avatar: 'SC', cursor: 15, color: '#7B2EFF' },
    { name: 'Marcus Wright', avatar: 'MW', cursor: 42, color: '#00BFFF' },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-b from-[#0D0D0D] to-[#121212] pt-[70px]">
      {/* Scenes Sidebar */}
      <div className="w-[320px] bg-[#0D0D0D] border-r border-[#222] flex flex-col">
        <div className="p-4 border-b border-[#222] flex items-center justify-between">
          <h2 className="text-white font-bold text-lg">Scènes</h2>
          <button className="p-2 bg-[#7B2EFF] rounded-lg hover:bg-[#6A28DD] transition-colors shadow-[0_0_15px_rgba(123,46,255,0.4)]">
            <Plus className="w-4 h-4 text-white" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {scenes.map((scene) => (
            <div
              key={scene.id}
              className={`p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                scene.active
                  ? 'bg-[#7B2EFF] text-white shadow-[0_0_20px_rgba(123,46,255,0.5)]'
                  : 'bg-[#161616] text-[#AAAAAA] hover:bg-[#1E1E1E] hover:text-white hover:shadow-[0_5px_15px_rgba(0,0,0,0.3)]'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <span className={`text-sm font-semibold ${scene.active ? 'text-white' : 'text-[#7B2EFF]'}`}>
                  SCÈNE {scene.number}
                </span>
                <span className={`text-xs ${scene.active ? 'text-white/80' : 'text-[#AAAAAA]'}`}>
                  {scene.duration}
                </span>
              </div>
              <p className={`text-sm font-medium ${scene.active ? 'text-white' : 'text-white/90'}`}>
                {scene.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Script Editor */}
      <div className="flex-1 flex flex-col">
        {/* Editor Header */}
        <div className="h-16 bg-[#111111]/90 backdrop-blur-[20px] border-b border-[#222] px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-white font-bold">DARK HORIZON - Scène 1</h2>
            <div className="flex items-center gap-2">
              {collaborators.map((collab) => (
                <div
                  key={collab.name}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold relative"
                  style={{ background: `linear-gradient(135deg, ${collab.color}, ${collab.color}dd)` }}
                >
                  {collab.avatar}
                  <span
                    className="absolute bottom-0 right-0 w-2 h-2 rounded-full border border-[#111111] animate-pulse"
                    style={{ backgroundColor: collab.color }}
                  ></span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#1E1E1E] text-white rounded-lg hover:bg-[#252525] transition-colors">
              <Eye className="w-4 h-4" />
              <span className="text-sm font-medium">Prévisualiser</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#7B2EFF] text-white rounded-lg hover:bg-[#6A28DD] transition-colors shadow-[0_0_15px_rgba(123,46,255,0.4)]">
              <Save className="w-4 h-4" />
              <span className="text-sm font-medium">Sauvegarder</span>
            </button>
            <button className="p-2 bg-[#1E1E1E] text-white rounded-lg hover:bg-[#252525] transition-colors">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Editor Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-[#151515]">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6 font-mono">
              <div className="relative group">
                <div className="absolute -left-12 top-0 text-[#555] text-sm">1</div>
                <div className="text-white">
                  <div className="text-[#7B2EFF] font-bold mb-2">INT. LABORATOIRE - NUIT</div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -left-12 top-0 text-[#555] text-sm">3</div>
                <div className="text-[#AAAAAA] italic mb-4">
                  Le laboratoire est plongé dans la pénombre. Des écrans holographiques projettent une lueur bleutée sur les murs métalliques. Au centre de la pièce, le DR. SARAH CHEN (35 ans, scientifique brillante) examine des données avec une concentration intense.
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -left-12 top-0 text-[#555] text-sm">8</div>
                <div className="mb-4">
                  <div className="text-[#00BFFF] font-bold mb-1">SARAH</div>
                  <div className="text-white ml-8">
                    (murmurant à elle-même)
                  </div>
                  <div className="text-white ml-8">
                    C'est impossible... Ces lectures ne devraient pas exister.
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -left-12 top-0 text-[#555] text-sm">13</div>
                <div className="text-[#AAAAAA] italic mb-4 bg-[#7B2EFF]/10 p-4 rounded-lg border-l-4 border-[#7B2EFF]">
                  Une alarme silencieuse commence à clignoter. Sarah se fige, ses yeux s'élargissent.
                  <div className="mt-2 flex items-center gap-2 text-xs text-[#7B2EFF]">
                    <MessageSquare className="w-3 h-3" />
                    <span>Marcus Wright a commenté</span>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -left-12 top-0 text-[#555] text-sm">18</div>
                <div className="mb-4">
                  <div className="text-[#00BFFF] font-bold mb-1">SARAH</div>
                  <div className="text-white ml-8">
                    (paniquée, tapant frénétiquement)
                  </div>
                  <div className="text-white ml-8">
                    Non, non, non... Pas maintenant!
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -left-12 top-0 text-[#555] text-sm">23</div>
                <div className="text-[#AAAAAA] italic mb-4 bg-[#00BFFF]/10 p-4 rounded-lg border-l-4 border-[#00BFFF]">
                  Les écrans autour d'elle commencent à afficher des symboles étranges. Une voix synthétique résonne dans le laboratoire.
                  <div className="mt-2 flex items-center gap-2 text-xs text-[#00BFFF]">
                    <MessageSquare className="w-3 h-3" />
                    <span>Elena Rodriguez a commenté</span>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -left-12 top-0 text-[#555] text-sm">28</div>
                <div className="mb-4">
                  <div className="text-[#FF6B6B] font-bold mb-1">ORDINATEUR (V.O.)</div>
                  <div className="text-white ml-8">
                    Protocole d'urgence activé. Séquence d'évacuation dans 60 secondes.
                  </div>
                </div>
              </div>

              <div className="h-64"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Comments Sidebar */}
      <div className="w-[340px] bg-[#0D0D0D] border-l border-[#222] flex flex-col">
        <div className="p-4 border-b border-[#222]">
          <h3 className="text-white font-bold">Commentaires</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-[#161616] rounded-xl p-4 hover:bg-[#1E1E1E] transition-all duration-300 shadow-[0_5px_15px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7B2EFF] to-[#00BFFF] flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                  {comment.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white text-sm font-semibold truncate">{comment.user}</span>
                    <span className="text-[#AAAAAA] text-xs flex-shrink-0 ml-2">{comment.time}</span>
                  </div>
                  <span className="text-[#7B2EFF] text-xs">Ligne {comment.line}</span>
                </div>
              </div>
              <p className="text-[#E0E0E0] text-sm">{comment.content}</p>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-[#222]">
          <textarea
            placeholder="Ajouter un commentaire..."
            className="w-full h-20 bg-[#1E1E1E] rounded-lg p-3 text-white text-sm placeholder:text-[#AAAAAA] border border-transparent focus:border-[#7B2EFF] outline-none resize-none transition-colors"
          />
          <button className="w-full mt-2 px-4 py-2 bg-[#7B2EFF] text-white rounded-lg hover:bg-[#6A28DD] transition-colors shadow-[0_0_15px_rgba(123,46,255,0.4)] font-medium">
            Publier
          </button>
        </div>
      </div>
    </div>
  );
}