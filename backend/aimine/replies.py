"""The sentences AImine says without asking the model."""

REPLIES = {
    "en": {
        "unknown": "I'd rather not guess on that one. Write to me here and the real Amine will see it.",
        "private": "That's not something I can share here. Write to me and we can talk about it.",
        "unchecked": (
            "I couldn't check my answer properly, so I'd rather not make something up. "
            "Write to me here and the real Amine will see it."
        ),
        "job_box": "Sure. Paste the job description below and I'll compare it with what I've done.",
        "match": (
            "Here's each requirement next to what my documents say. \"Not shown\" only means they "
            "don't mention it, so feel free to ask me."
        ),
        "not_a_job": "I couldn't find any job requirements in that text. Want to paste another one?",
    },
    "fr": {
        "unknown": "Là-dessus, je préfère ne pas deviner. Écrivez-moi ici, le vrai Amine verra votre message.",
        "private": "Je ne peux pas en parler ici. Écrivez-moi et on en discute.",
        "unchecked": (
            "Je n'ai pas réussi à vérifier ma réponse, et je préfère ne rien inventer. "
            "Écrivez-moi ici, le vrai Amine verra votre message."
        ),
        "job_box": "Avec plaisir. Collez l'offre ci-dessous et je la compare à ce que j'ai fait.",
        "match": (
            "Voici chaque exigence, avec ce qu'en disent mes documents. « Non montré » veut "
            "seulement dire qu'ils n'en parlent pas, donc n'hésitez pas à me demander."
        ),
        "not_a_job": "Je n'ai pas trouvé d'exigences dans ce texte. Vous voulez en coller un autre ?",
    },
}
