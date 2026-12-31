import React from 'react'
import styled from 'styled-components'

export default function SpotifyTrack(item: any, i: number) {

  return (
    <SpotifyItem>
        <TrackNumber $fontSize="1.3rem">{item.i + 1}</TrackNumber>
      <AlbumCover src={item?.item?.album?.images[0]?.url} alt={item?.item?.album?.name}></AlbumCover>
      <SongInfo><TrackArtistName><a href={item?.item?.external_urls?.spotify}>{item?.item?.name}</a></TrackArtistName><p className="artists">
        <i>{item ? 
          (item?.item?.artists).map((artist: any, i: number) => {
          return (
            <>{i != (item?.item?.artists).length - 1 ? <TrackArtistName><a href={artist?.external_urls?.spotify} target="_blank">{artist.name}</a>, </TrackArtistName> : <TrackArtistName><a href={artist.external_urls.spotify} target="_blank">{artist.name}</a></TrackArtistName>}</>
          )
        })
        : null}</i>
      </p></SongInfo>
      <TrackLength>{(item?.item?.duration_ms / 1000 / 60).toFixed(2).replace(".", ":")}</TrackLength>
    </SpotifyItem>
  )
}

const SpotifyItem = styled.div`
display: grid;
grid-template-columns: 70px 70px 3fr 1fr 1fr;
height: fit-content;
width: 100%;
margin-bottom: 15px;
align-items: flex-start;
justify-content: center;
gap: 20px;

@media screen and (max-width: 768px) {
grid-template-columns: 1fr 1fr 2fr;
}
`

const TrackArtistName = styled.div`
text-decoration: none;
display: inline;

&::first-child {
font-weight: bold;
}

a {
text-decoration: none;
}
a:hover {
text-decoration: underline;
}
`

const TrackNumber = styled.p<{ $fontSize?: string; }>`
font-size: ${props => props.$fontSize || "1.3rem"};
text-align: center;
font-weight: bold;
    height: 70px;
    width: 70px;
    vertical-align: middle;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid #148255;
    border-radius: 99%;

    @media screen and (max-width: 768px) {
display: none;
}
`

const AlbumCover = styled.img`
height: 70px;

    @media screen and (max-width: 768px) {
display: none;
}
`

const ArtistIcon = styled.div`
width: 70px;
height: 70px;
background-size: cover;
background-position: center;
`

const SongInfo = styled.div`
display: flex;
flex-direction: column;

.artists {
overflow: hidden;
font-size: 0.8rem;
margin-top: 2px;
}
`

const TrackLength = styled.div`
text-align: center;
`
