
/**
 * Custom blocks
 */
//% block="Instruments"
//% color=#0fbc11 icon="\uf7a6"
namespace customInstruments {
    export enum InstrumentParameter {
        //% block="octave"
        Octave,
        //% block="waveform"
        Waveform,
        //% block="volume envelope attack"
        AmpAttack,
        //% block="volume envelope decay"
        AmpDecay,
        //% block="volume envelope sustain"
        AmpSustain,
        //% block="volume envelope release"
        AmpRelease,
        //% block="volume"
        AmpAmplitude,
        //% block="pitch envelope attack"
        PitchAttack,
        //% block="pitch envelope decay"
        PitchDecay,
        //% block="pitch envelope sustain"
        PitchSustain,
        //% block="pitch envelope release"
        PitchRelease,
        //% block="pitch envelope amount"
        PitchAmplitude,
        //% block="tremolo frequency"
        AmpLFOFrequency,
        //% block="tremolo amount"
        AmpLFOAmplitude,
        //% block="vibrato frequency"
        PitchLFOFrequency,
        //% block="vibrato amount"
        PitchLFOAmplitude
    }

    export enum InstrumentId {
        //% jres="sprites.builtin.dog0"
        Dog = 0,
        //% jres="sprites.duck.duck2"
        Duck = 1,
        //% jres="sprites.builtin.cat0"
        Cat = 2,
        //% jres="sprites.builtin.clownFish0"
        Fish = 3,
        //% jres="sprites.vehicle.carRedRight"
        Car = 4,
        //% jres="sprites.builtin.computer1"
        Computer = 5,
        //% jres="sprites.food.smallBurger"
        Burger = 6,
        //% jres="sprites.food.smallCherries"
        Cherry = 7,
        //% jres="sprites.food.smallLemon"
        Lemon = 8
    }

    export enum Waveform {
        //% block="triangle"
        Triangle = 1,
        //% block="sawtooth"
        Sawtooth = 2,
        //% block="sine"
        Sine = 3,
        //% block="square"
        Square = 15,

        //% block="tunable noise"
        TunableNoise = 4,
        //% block="white noise"
        WhiteNoise = 5,

        //% block="pulse (10%)"
        Pulse10 = 11,
        //% block="pulse (20%)"
        Pulse20 = 12,
        //% block="pulse (30%)"
        Pulse30 = 13,
        //% block="pulse (40%)"
        Pulse40 = 14,

        //% block="cycle noise 16"
        Cycle16 = 16,
        //% block="cycle noise 32"
        Cycle32 = 17,
        //% block="cycle noise 64"
        Cycle64 = 18,
    }

    export enum AmpEnvelopeParam {
        //% block=attack
        Attack = InstrumentParameter.AmpAttack,
        //% block=decay
        Decay = InstrumentParameter.AmpDecay,
        //% block=release
        Release = InstrumentParameter.AmpRelease
    }

    export enum PitchEnvelopeParam {
        //% block=attack
        Attack = InstrumentParameter.PitchAttack,
        //% block=decay
        Decay = InstrumentParameter.PitchDecay,
        //% block=release
        Release = InstrumentParameter.PitchRelease
    }

    //% blockId="custom_instrument_makeSongWritable"
    //% block="make $song writable"
    //% song.shadow=music_song_field_editor
    //% group=General
    //% weight=100
    export function makeSongWritable(song: music.Playable): music.Playable {
        if (!(song instanceof music.sequencer.Song)) {
            throw "setTrackParameter can only be called on songs"
        }

        return new music.sequencer.Song((song as music.sequencer.Song).buf.slice());
    }

    //% blockId="custom_instrument_setTrackParameter"
    //% block="$song set $id $parameter to $value"
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% id.shadow=custom_instrument__instrumentId
    //% inlineInputMode=inline
    //% group=General
    //% weight=10
    //% blockHidden=true
    export function setTrackParameter(
        song: music.Playable,
        id: number,
        parameter: InstrumentParameter,
        value: number,
    ) {
        if (!(song instanceof music.sequencer.Song)) {
            throw "setTrackParameter can only be called on songs"
        }

        const asSong = song as music.sequencer.Song;
        for (const track of asSong.tracks) {
            if (track.id === id) {
                setInstrumentParameter((track as music.sequencer.MelodicTrack).instrument, parameter, value);
            }
        }
    }

    //% blockId=custom_instrument_setWaveform
    //% block="$song set $id waveform to $waveform"
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% id.shadow=custom_instrument__instrumentId
    //% inlineInputMode=inline
    //% group=General
    //% weight=50
    export function setWaveform(
        song: music.Playable,
        id: number,
        waveform: Waveform,
    ) {
        setTrackParameter(
            song,
            id,
            InstrumentParameter.Waveform,
            waveform as number
        );
    }


    //% blockId=custom_instrument_setOctave
    //% block="$song set $id octave to $octave"
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% octave.min=0
    //% octave.defl=4
    //% octave.max=6
    //% id.shadow=custom_instrument__instrumentId
    //% inlineInputMode=inline
    //% group=General
    //% weight=40
    export function setOctave(
        song: music.Playable,
        id: number,
        octave: number,
    ) {
        setTrackParameter(
            song,
            id,
            InstrumentParameter.Octave,
            octave as number
        );
    }

    //% blockId=custom_instrument_setVolume
    //% block="$song set $id volume to $volume \\%"
    //% volume.min=0
    //% volume.max=100
    //% volume.defl=100
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% id.shadow=custom_instrument__instrumentId
    //% inlineInputMode=inline
    //% group=Volume
    //% weight=100
    export function setVolume(
        song: music.Playable,
        id: number,
        volume: number,
    ) {
        volume = Math.clamp(0, 100, volume);
        setTrackParameter(
            song,
            id,
            InstrumentParameter.AmpAmplitude,
            (volume / 100) * 1024
        );
    }

    //% blockId=custom_instrument_setAmpEnvelopeTime
    //% block="$song set $id volume envelope $param to $millis ms"
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% id.shadow=custom_instrument__instrumentId
    //% millis.shadow=timePicker
    //% inlineInputMode=inline
    //% group=Volume
    //% weight=50
    //% blockGap=8
    export function setAmpEnvelopeTime(
        song: music.Playable,
        id: number,
        param: AmpEnvelopeParam,
        millis: number
    ) {
        setTrackParameter(song, id, param as number, millis);
    }

    //% blockId=custom_instrument_setAmpEnvelopeSustain
    //% block="$song set $id volume envelope sustain $percentage \\%"
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% id.shadow=custom_instrument__instrumentId
    //% percentage.min=0
    //% percentage.max=100
    //% percentage.defl=50
    //% inlineInputMode=inline
    //% group=Volume
    //% weight=40
    export function setAmpEnvelopeSustain(
        song: music.Playable,
        id: number,
        percentage: number
    ) {
        percentage = Math.clamp(0, 100, percentage);
        setTrackParameter(
            song,
            id,
            InstrumentParameter.AmpSustain,
            (percentage / 100) * 1024
        )
    }

    //% blockId=custom_instruments_setTremolo
    //% block="$song set $id tremolo frequency $frequency hz amount $amount"
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% id.shadow=custom_instrument__instrumentId
    //% frequency.min=1
    //% frequency.max=10
    //% frequency.defl=1
    //% amount.min=0
    //% amount.max=1023
    //% amount.defl=1023
    //% inlineInputMode=inline
    //% group=Volume
    //% weight=0
    export function setTremolo(
        song: music.Playable,
        id: number,
        frequency: number,
        amount: number
    ) {
        frequency = Math.clamp(1, 10, frequency);
        amount = Math.clamp(0, 1023, amount);
        setTrackParameter(
            song,
            id,
            InstrumentParameter.AmpLFOFrequency,
            frequency
        );
        setTrackParameter(
            song,
            id,
            InstrumentParameter.AmpLFOAmplitude,
            amount
        );
    }

    //% blockId=custom_instrument_setPitchEnvelopeAmount
    //% block="$song set $id pitch envelope amount to $amount hz"
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% id.shadow=custom_instrument__instrumentId
    //% amount.min=-1024
    //% amount.max=1024
    //% amount.defl=0
    //% inlineInputMode=inline
    //% group=Pitch
    //% weight=50
    //% blockGap=8
    export function setPitchEnvelopeAmount(
        song: music.Playable,
        id: number,
        amount: number
    ) {
        setTrackParameter(song, id, InstrumentParameter.PitchAmplitude, amount);
    }

    //% blockId=custom_instrument_setPitchEnvelopeTime
    //% block="$song set $id pitch envelope $param to $millis ms"
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% id.shadow=custom_instrument__instrumentId
    //% millis.shadow=timePicker
    //% inlineInputMode=inline
    //% group=Pitch
    //% weight=40
    //% blockGap=8
    export function setPitchEnvelopeTime(
        song: music.Playable,
        id: number,
        param: PitchEnvelopeParam,
        millis: number
    ) {
        setTrackParameter(song, id, param as number, millis);
    }

    //% blockId=custom_instrument_setPitchEnvelopeSustain
    //% block="$song set $id pitch envelope sustain $percentage \\%"
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% id.shadow=custom_instrument__instrumentId
    //% percentage.min=0
    //% percentage.max=100
    //% percentage.defl=50
    //% inlineInputMode=inline
    //% group=Pitch
    //% weight=30
    export function setPitchEnvelopeSustain(
        song: music.Playable,
        id: number,
        percentage: number
    ) {
        percentage = Math.clamp(0, 100, percentage);
        setTrackParameter(
            song,
            id,
            InstrumentParameter.PitchSustain,
            (percentage / 100) * 1024
        )
    }


    //% blockId=custom_instruments_setVibrato
    //% block="$song set $id vibrato frequency $frequency hz amount $amount hz"
    //% song.shadow=variables_get
    //% song.defl=mySong
    //% id.shadow=custom_instrument__instrumentId
    //% frequency.min=1
    //% frequency.max=10
    //% frequency.defl=1
    //% amount.min=-1024
    //% amount.max=1024
    //% amount.defl=0
    //% inlineInputMode=inline
    //% group=Pitch
    //% weight=0
    export function setVibrato(
        song: music.Playable,
        id: number,
        frequency: number,
        amount: number
    ) {
        frequency = Math.clamp(1, 10, frequency);
        amount = Math.clamp(0, 1023, amount);
        setTrackParameter(
            song,
            id,
            InstrumentParameter.PitchLFOFrequency,
            frequency
        );
        setTrackParameter(
            song,
            id,
            InstrumentParameter.PitchLFOAmplitude,
            amount
        );
    }

    export function setInstrumentParameter(
        instrument: music.sequencer.Instrument,
        parameter: InstrumentParameter,
        value: number
    ) {
        if (parameter === InstrumentParameter.Waveform) {
            instrument.waveform = value;
        }
        else if (parameter === InstrumentParameter.AmpAttack) {
            instrument.ampEnvelope.attack = value;
        }
        else if (parameter === InstrumentParameter.AmpDecay) {
            instrument.ampEnvelope.decay = value;
        }
        else if (parameter === InstrumentParameter.AmpSustain) {
            instrument.ampEnvelope.sustain = value;
        }
        else if (parameter === InstrumentParameter.AmpRelease) {
            instrument.ampEnvelope.release = value;
        }
        else if (parameter === InstrumentParameter.AmpAmplitude) {
            instrument.ampEnvelope.amplitude = value;
        }
        else if (parameter === InstrumentParameter.PitchAttack) {
            instrument.pitchEnvelope.attack = value;
        }
        else if (parameter === InstrumentParameter.PitchDecay) {
            instrument.pitchEnvelope.decay = value;
        }
        else if (parameter === InstrumentParameter.PitchSustain) {
            instrument.pitchEnvelope.sustain = value;
        }
        else if (parameter === InstrumentParameter.PitchRelease) {
            instrument.pitchEnvelope.release = value;
        }
        else if (parameter === InstrumentParameter.PitchAmplitude) {
            instrument.pitchEnvelope.amplitude = value;
        }
        else if (parameter === InstrumentParameter.AmpLFOFrequency) {
            instrument.ampLFO.frequency = value;
        }
        else if (parameter === InstrumentParameter.AmpLFOAmplitude) {
            instrument.ampLFO.amplitude = value;
        }
        else if (parameter === InstrumentParameter.PitchLFOFrequency) {
            instrument.pitchLFO.frequency = value;
        }
        else if (parameter === InstrumentParameter.PitchLFOAmplitude) {
            instrument.pitchLFO.amplitude = value;
        }
        else if (parameter === InstrumentParameter.Octave) {
            instrument.octave = value;
        }
    }

    //% blockId=custom_instrument__instrumentId
    //% block="$id"
    //% shim=TD_ID
    //% id.fieldEditor="imagedropdown"
    //% id.fieldOptions.columns="5"
    //% id.fieldOptions.width="380"
    //% id.fieldOptions.maxRows=4
    //% group=General
    //% weight=0
    export function _instrumentId(id: InstrumentId): number {
        return id;
    }
}
