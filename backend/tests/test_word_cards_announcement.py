from uuid import uuid4

from app.api.dependencies import get_current_user
from app.main import app
from app.models import User


def test_word_cards_announcement_is_per_account_and_idempotent(api_client, db_session):
    account = "/api/auth/me"
    dismissal = account + "/announcements/word-cards/dismissal"
    assert api_client.get(account).json()["word_cards_announcement_dismissed"] is False
    assert api_client.post(dismissal).status_code == 204
    assert api_client.post(dismissal).status_code == 204
    assert api_client.get(account).json()["word_cards_announcement_dismissed"] is True

    other = User(id=str(uuid4()), email="another@example.invalid", role="user", access_tier="free")
    db_session.add(other)
    db_session.commit()
    app.dependency_overrides[get_current_user] = lambda: other
    assert api_client.get(account).json()["word_cards_announcement_dismissed"] is False
