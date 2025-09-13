/**
 * Gore and Glory Warband Builder - Game Data
 * Contains all the data for factions, characters, classes, equipment, etc.
 */

const GoreAndGloryData = {
    factions: [
        { id: "amazons", name: "Amazons" },
        { id: "barakshi", name: "Barak'shi" },
        { id: "cult_of_the_damned", name: "Cult of the Damned" },
        { id: "dwar_sultanate", name: "Dwar Sultanate" },
        { id: "fae_courts", name: "Fae Courts" },
        { id: "glutton_states", name: "Glutton States" },
        { id: "haitana_kai", name: "Haitana Kai" },
        { id: "imperial_ecclesiarchy", name: "Imperial Ecclesiarchy" },
        { id: "imperial_rangers", name: "Imperial Rangers" },
        { id: "maeorc_tauas", name: "Maeorc Tauas" },
        { id: "mercenary_companies", name: "Mercenary Companies" },
        { id: "mire_tribes", name: "Mire Tribes" },
        { id: "primal_horde", name: "Primal Horde" },
        { id: "romirri_troupes", name: "Romirri Troupes" },
        { id: "valkyr_clans", name: "Valkyr Clans" },
        { id: "yokai_shogunate", name: "Yokai Shogunate" }
    ],
    
    factionRules: {
        "amazons": {
            name: "Contest of Blood",
            description: "Whenever a model from this Warband removes an enemy model as a Casualty (other than fleeing), all friendly models within 3\" and LOS of the model that removed the enemy model must choose to either remove up to (1) Fatigue Marker or gain a +1 Bonus to their Cs Stat until the end of their next Activation. A model may be affected by this rule multiple times in a Turn but may only gain the Cs bonus a maximum of twice. In addition, no models in this warband may equip any armor other than Light Armor and/or a shield.",
            equipmentRestrictions: {
                armor: ["light_armor"]
            },
            abilities: ["acrobatic_assault"]
        },
        "barakshi": {
            name: "Arcane Power",
            description: "Each model in this Warband gains X Arcane Power Markers at the beginning of the first Objectives Phase of the game. X equals the models level. Whenever a model performs the Cast action, it may spend an Arcane Power Marker to reduce the CV of the spell by (1) to a minimum of (1). A model may not spend more than one Arcane Power Marker per Cast Action.",
            equipmentRestrictions: {
                armor: ["light_armor"],
                shields: ["buckler"]
            }
        },
        "cult_of_the_damned": {
            name: "Hierarchy",
            description: "Each Warband must choose a Magister to be the Cult Leader. If this model is slain, all friendly models suffer a -3 Penalty to their Mr Stat for the remainder of the game.",
            specialRules: ["The Walking Dead", "Cult Artifacts"]
        },
        // Additional faction rules would be added here
    },
    
    characters: {
        // Amazons Characters
        "amazonian": {
            name: "Amazonian",
            faction: "amazons",
            stats: { cs: 3, mi: 3, ag: 4, bd: 5, mr: 5, size: 1 },
            glory: 20,
            traits: ["fitness", "unstoppable"],
            abilities: [],
            specialTraits: [{
                name: "Daughters of Battle",
                description: "This model gains a +1 bonus to its Mr stat for each Damage Marker it has"
            }]
        },
        "gorgon": {
            name: "Gorgon",
            faction: "amazons",
            stats: { cs: 3, mi: 3, ag: 4, bd: 3, mr: 5, size: 2 },
            glory: 30,
            traits: ["intimidation", "slippery"],
            abilities: ["terrifying_stare"],
            specialTraits: []
        },
        "gargoyle": {
            name: "Gargoyle",
            faction: "amazons",
            stats: { cs: 3, mi: 3, ag: 5, bd: 2, mr: 5, size: 1 },
            glory: 20,
            traits: ["fly", "natural_weapons"],
            abilities: [],
            specialTraits: [{
                name: "Savage Talons",
                description: "This model's Unarmed weapon gains the Bleeding (D) Malady"
            }]
        },
        "valkyrie": {
            name: "Valkyrie",
            faction: "amazons",
            stats: { cs: 3, mi: 3, ag: 2, bd: 5, mr: 5, size: 1 },
            glory: 
