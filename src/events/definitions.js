// Supported event names with their expected source
const EVENT_DEFINITIONS = {
  // Metaverse user events
  'session.start':        { source: 'metaverse', description: 'User starts a metaverse session' },
  'session.end':          { source: 'metaverse', description: 'User ends a metaverse session' },
  'room.visit':           { source: 'metaverse', description: 'User visits a partner showroom' },
  'room.leave':           { source: 'metaverse', description: 'User leaves a partner showroom' },
  'offer.view':           { source: 'metaverse', description: 'User views an Orange offer' },
  'offer.click':          { source: 'metaverse', description: 'User clicks/starts an offer journey' },
  'media.interact':       { source: 'metaverse', description: 'User interacts with a media item' },

  // Partner events
  'partner.room_visit':   { source: 'partners', description: 'A visit to a partner showroom (partner-side)' },
  'partner.video_watch':  { source: 'partners', description: 'Video watch time in a partner showroom' },
  'partner.model_interact': { source: 'partners', description: '3D model interaction in showroom' },
  'partner.media_upload': { source: 'partners', description: 'Partner uploads media' },
  'partner.profile_update': { source: 'partners', description: 'Partner updates profile' },
};

// Counter names that get auto-incremented on event ingestion
const COUNTER_MAPPINGS = {
  'session.start':        [{ name: 'session_count', targetKey: null }],
  'room.visit':           [{ name: 'room_visit', targetKey: 'targetId' }],
  'offer.view':           [{ name: 'offer_view', targetKey: 'targetId' }],
  'offer.click':          [{ name: 'offer_click', targetKey: 'targetId' }],
  'media.interact':       [{ name: 'media_interact', targetKey: 'targetId' }],
  'partner.room_visit':   [{ name: 'partner_room_visit', targetKey: 'targetId' }],
  'partner.video_watch':  [{ name: 'partner_video_watch', targetKey: 'targetId' }],
  'partner.model_interact': [{ name: 'partner_model_interact', targetKey: 'targetId' }],
};

function isValidEvent(eventName) {
  return eventName in EVENT_DEFINITIONS;
}

function getExpectedSource(eventName) {
  return EVENT_DEFINITIONS[eventName]?.source || null;
}

module.exports = { EVENT_DEFINITIONS, COUNTER_MAPPINGS, isValidEvent, getExpectedSource };
